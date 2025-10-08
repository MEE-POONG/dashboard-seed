import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, FileText, Image, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { validateFile, rateLimiter } from '@/lib/validation';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

interface SecureFileUploadProps {
  onUploadComplete?: (files: Array<{ url: string; name: string; type: string }>) => void;
  maxFiles?: number;
  maxSizeBytes?: number;
  allowedTypes?: string[];
  bucket?: string;
  className?: string;
}

interface UploadFile extends File {
  id: string;
  progress: number;
  error?: string;
  url?: string;
}

export function SecureFileUpload({
  onUploadComplete,
  maxFiles = 5,
  maxSizeBytes = 10 * 1024 * 1024, // 10MB
  allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  bucket = 'uploads',
  className
}: SecureFileUploadProps) {
  const { user } = useAuth();
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (!user) {
      alert('You must be logged in to upload files');
      return;
    }

    // Rate limiting check
    const userId = user.id;
    if (!rateLimiter.isAllowed(`upload_${userId}`, 10, 60000)) { // 10 uploads per minute
      alert('Upload rate limit exceeded. Please wait before uploading more files.');
      return;
    }

    // Fraud detection check
    try {
      const { data: fraudCheck } = await supabase.functions.invoke('fraud-detection', {
        body: { type: 'file_upload', metadata: { file_count: acceptedFiles.length } }
      });

      if (fraudCheck && !fraudCheck.allowed) {
        alert('Upload blocked for security reasons. Please contact support if you believe this is an error.');
        return;
      }
    } catch (error) {
      console.warn('Fraud detection check failed:', error);
      // Continue with upload but log the issue
    }

    const validatedFiles: UploadFile[] = [];

    for (const file of acceptedFiles) {
      const validation = validateFile(file, { maxSize: maxSizeBytes, allowedTypes });
      
      if (validation.isValid) {
        validatedFiles.push({
          ...file,
          id: crypto.randomUUID(),
          progress: 0
        });
      } else {
        // Add file with error
        validatedFiles.push({
          ...file,
          id: crypto.randomUUID(),
          progress: 0,
          error: validation.errors.join(', ')
        });
      }
    }

    setFiles(prev => [...prev, ...validatedFiles].slice(0, maxFiles));
  }, [user, maxFiles, maxSizeBytes, allowedTypes]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles,
    accept: allowedTypes.reduce((acc, type) => {
      acc[type] = [];
      return acc;
    }, {} as Record<string, string[]>)
  });

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const uploadFiles = async () => {
    if (!user) return;

    setUploading(true);
    const validFiles = files.filter(f => !f.error);
    
    try {
      for (const file of validFiles) {
        const fileExtension = file.name.split('.').pop();
        const fileName = `${user.id}/${Date.now()}_${crypto.randomUUID()}.${fileExtension}`;
        
        // Update progress
        setFiles(prev => prev.map(f => 
          f.id === file.id ? { ...f, progress: 0 } : f
        ));

        const { data, error } = await supabase.storage
          .from(bucket)
          .upload(fileName, file, {
            cacheControl: '3600',
            upsert: false
          });

        if (error) {
          setFiles(prev => prev.map(f => 
            f.id === file.id ? { ...f, error: error.message, progress: 0 } : f
          ));
          continue;
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from(bucket)
          .getPublicUrl(fileName);

        // Update progress to 100% and set URL
        setFiles(prev => prev.map(f => 
          f.id === file.id ? { ...f, progress: 100, url: publicUrl } : f
        ));

        // Log upload for audit
        await supabase.functions.invoke('audit-logger', {
          body: {
            action: 'file_uploaded',
            resource_type: 'media_file',
            metadata: {
              file_name: file.name,
              file_size: file.size,
              file_type: file.type,
              bucket,
              path: fileName
            }
          }
        });

        // Store file info in audit log instead of media_files table
        // since media_files table doesn't exist in current schema
      }

      const completedFiles = files
        .filter(f => f.url)
        .map(f => ({ url: f.url!, name: f.name, type: f.type }));

      if (completedFiles.length > 0 && onUploadComplete) {
        onUploadComplete(completedFiles);
      }

    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) {
      return <Image className="h-4 w-4" />;
    }
    return <FileText className="h-4 w-4" />;
  };

  return (
    <div className={cn("space-y-4", className)}>
      <Card>
        <div
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
            isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary"
          )}
        >
          <input {...getInputProps()} />
          <Upload className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
          {isDragActive ? (
            <p>Drop the files here...</p>
          ) : (
            <div>
              <p className="text-lg font-medium">Drop files here or click to browse</p>
              <p className="text-sm text-muted-foreground mt-2">
                Max {maxFiles} files, {Math.round(maxSizeBytes / 1024 / 1024)}MB each
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Allowed: {allowedTypes.join(', ')}
              </p>
            </div>
          )}
        </div>
      </Card>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file) => (
            <Card key={file.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getFileIcon(file.type)}
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {Math.round(file.size / 1024)} KB
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {file.error ? (
                    <Badge variant="destructive" className="flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      Error
                    </Badge>
                  ) : file.url ? (
                    <Badge variant="default">Uploaded</Badge>
                  ) : uploading ? (
                    <div className="w-24">
                      <Progress value={file.progress} className="h-2" />
                    </div>
                  ) : (
                    <Badge variant="secondary">Ready</Badge>
                  )}
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(file.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              {file.error && (
                <Alert className="mt-2">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{file.error}</AlertDescription>
                </Alert>
              )}
            </Card>
          ))}
          
          {files.some(f => !f.error && !f.url) && (
            <Button 
              onClick={uploadFiles} 
              disabled={uploading}
              className="w-full"
            >
              {uploading ? 'Uploading...' : `Upload ${files.filter(f => !f.error && !f.url).length} file(s)`}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}