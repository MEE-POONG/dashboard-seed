import { useState } from 'react'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { LanguageSwitcher } from '@/components/ui/language-switcher'
import { Modal, ConfirmModal, useModal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/toast-custom'
import { useTranslation } from 'react-i18next'
import { 
  Settings, 
  Palette, 
  Globe, 
  Bell,
  Shield,
  Star,
  Heart,
  Download,
  Upload,
  Trash2
} from 'lucide-react'

export default function UtilityDemo() {
  const { t } = useTranslation()
  const { success, error, info, warning } = useToast()
  
  // Modal states
  const basicModal = useModal()
  const settingsModal = useModal()
  const confirmModal = useModal()
  
  // Demo state
  const [name, setName] = useState('')

  const handleSave = () => {
    if (name.trim()) {
      success(t('message.saveSuccess'), `Profile updated for ${name}`)
      setName('')
      settingsModal.closeModal()
    } else {
      error(t('message.saveError'), 'Name is required')
    }
  }

  const handleDelete = () => {
    warning('Item Deleted', 'The item has been permanently removed')
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header with utilities */}
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-3xl font-bold">{t('common.settings')}</h1>
          <p className="text-muted-foreground">
            Utility features demo - Dark mode, i18n, modals, toasts, and enhanced components
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>

      {/* Enhanced Components Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Buttons Showcase */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Enhanced Buttons</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="default" icon={<Download />}>
              {t('common.download')}
            </Button>
            <Button variant="success" icon={<Upload />} iconPosition="right">
              {t('common.upload')}
            </Button>
            <Button variant="premium" loading>
              Premium Action
            </Button>
            <Button variant="destructive" size="sm" icon={<Trash2 />}>
              {t('common.delete')}
            </Button>
          </CardContent>
        </Card>

        {/* Badges Showcase */}
        <Card className="hover:border-primary transition-colors border-2">
          <CardHeader>
            <CardTitle>Enhanced Badges</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="success" icon={<Star />}>Featured</Badge>
              <Badge variant="premium">Premium</Badge>
              <Badge variant="new">New</Badge>
              <Badge variant="warning">Limited</Badge>
              <Badge variant="info" size="lg">Information</Badge>
              <Badge variant="outline" icon={<Heart />}>Favorite</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Cards Showcase */}
        <Card className="bg-gradient-to-br from-card via-card to-muted border hover:shadow-lg hover:shadow-primary/25 transition-shadow">
          <CardHeader>
            <CardTitle>Enhanced Cards</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              This card has gradient background and glow hover effect
            </p>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Interactive Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Modal Demos */}
        <Card>
          <CardHeader>
            <CardTitle>Modal Components</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="outline" 
              onClick={basicModal.openModal}
              icon={<Settings />}
            >
              Open Basic Modal
            </Button>
            
            <Button 
              variant="outline" 
              onClick={settingsModal.openModal}
              icon={<Palette />}
            >
              Open Settings Modal
            </Button>
            
            <Button 
              variant="destructive" 
              onClick={confirmModal.openModal}
              icon={<Shield />}
            >
              Open Confirm Modal
            </Button>
          </CardContent>
        </Card>

        {/* Toast Demos */}
        <Card>
          <CardHeader>
            <CardTitle>Toast Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="success" 
              onClick={() => success('Success!', 'Operation completed successfully')}
              size="sm"
            >
              Success Toast
            </Button>
            
            <Button 
              variant="destructive" 
              onClick={() => error('Error!', 'Something went wrong')}
              size="sm"
            >
              Error Toast
            </Button>
            
            <Button 
              variant="info" 
              onClick={() => info('Info', 'Here is some information')}
              size="sm"
            >
              Info Toast
            </Button>
            
            <Button 
              variant="warning" 
              onClick={() => warning('Warning', 'Please be careful')}
              size="sm"
            >
              Warning Toast
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Language Demo */}
      <Card className="border shadow-md">
        <CardHeader>
          <CardTitle>
            <Globe className="inline mr-2" />
            Internationalization Demo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <strong>Navigation:</strong>
              <p>{t('nav.home')}</p>
              <p>{t('nav.marketplace')}</p>
              <p>{t('nav.dashboard')}</p>
            </div>
            <div>
              <strong>Auth:</strong>
              <p>{t('auth.signIn')}</p>
              <p>{t('auth.email')}</p>
              <p>{t('auth.password')}</p>
            </div>
            <div>
              <strong>Common:</strong>
              <p>{t('common.save')}</p>
              <p>{t('common.cancel')}</p>
              <p>{t('common.loading')}</p>
            </div>
            <div>
              <strong>Messages:</strong>
              <p>{t('message.loginSuccess')}</p>
              <p>{t('message.uploadSuccess')}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <Modal
        isOpen={basicModal.isOpen}
        onClose={basicModal.closeModal}
        title="Basic Modal"
        description="This is a basic modal example"
      >
        <p>This is the modal content. You can put any content here.</p>
        <div className="mt-4 flex gap-2">
          <Button onClick={basicModal.closeModal}>Close</Button>
        </div>
      </Modal>

      <Modal
        isOpen={settingsModal.isOpen}
        onClose={settingsModal.closeModal}
        title="Profile Settings"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSave}>
              {t('common.save')}
            </Button>
            <Button variant="outline" onClick={settingsModal.closeModal}>
              {t('common.cancel')}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={confirmModal.closeModal}
        onConfirm={handleDelete}
        title="Confirm Deletion"
        description="Are you sure you want to delete this item? This action cannot be undone."
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  )
}