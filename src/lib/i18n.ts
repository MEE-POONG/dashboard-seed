import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  en: {
    translation: {
      // Navigation
      "nav.home": "Home",
      "nav.marketplace": "Marketplace",
      "nav.dashboard": "Dashboard",
      "nav.login": "Login",
      "nav.register": "Register",
      "nav.logout": "Logout",
      
      // Common
      "common.loading": "Loading...",
      "common.error": "Error",
      "common.success": "Success",
      "common.cancel": "Cancel",
      "common.confirm": "Confirm",
      "common.save": "Save",
      "common.edit": "Edit",
      "common.delete": "Delete",
      "common.create": "Create",
      "common.update": "Update",
      "common.search": "Search",
      "common.filter": "Filter",
      "common.sort": "Sort",
      "common.upload": "Upload",
      "common.download": "Download",
      
      // Auth
      "auth.signIn": "Sign In",
      "auth.signUp": "Sign Up",
      "auth.email": "Email",
      "auth.password": "Password",
      "auth.confirmPassword": "Confirm Password",
      "auth.forgotPassword": "Forgot Password?",
      "auth.rememberMe": "Remember me",
      "auth.alreadyHaveAccount": "Already have an account?",
      "auth.dontHaveAccount": "Don't have an account?",
      
      // Dashboard
      "dashboard.overview": "Overview",
      "dashboard.analytics": "Analytics",
      "dashboard.settings": "Settings",
      "dashboard.profile": "Profile",
      
      // Marketplace
      "marketplace.title": "Marketplace",
      "marketplace.featured": "Featured",
      "marketplace.categories": "Categories",
      "marketplace.price": "Price",
      "marketplace.rating": "Rating",
      "marketplace.addToCart": "Add to Cart",
      "marketplace.viewDetails": "View Details",
      
      // Admin
      "admin.dashboard": "Admin Dashboard",
      "admin.users": "Users",
      "admin.products": "Products",
      "admin.orders": "Orders",
      "admin.reports": "Reports",
      
      // Messages
      "message.loginSuccess": "Successfully logged in",
      "message.loginError": "Login failed",
      "message.logoutSuccess": "Successfully logged out",
      "message.uploadSuccess": "File uploaded successfully",
      "message.uploadError": "Upload failed",
      "message.saveSuccess": "Changes saved successfully",
      "message.saveError": "Failed to save changes",
    }
  },
  es: {
    translation: {
      // Navigation
      "nav.home": "Inicio",
      "nav.marketplace": "Mercado",
      "nav.dashboard": "Panel",
      "nav.login": "Iniciar Sesión",
      "nav.register": "Registrarse",
      "nav.logout": "Cerrar Sesión",
      
      // Common
      "common.loading": "Cargando...",
      "common.error": "Error",
      "common.success": "Éxito",
      "common.cancel": "Cancelar",
      "common.confirm": "Confirmar",
      "common.save": "Guardar",
      "common.edit": "Editar",
      "common.delete": "Eliminar",
      "common.create": "Crear",
      "common.update": "Actualizar",
      "common.search": "Buscar",
      "common.filter": "Filtrar",
      "common.sort": "Ordenar",
      "common.upload": "Subir",
      "common.download": "Descargar",
      
      // Auth
      "auth.signIn": "Iniciar Sesión",
      "auth.signUp": "Registrarse",
      "auth.email": "Correo Electrónico",
      "auth.password": "Contraseña",
      "auth.confirmPassword": "Confirmar Contraseña",
      "auth.forgotPassword": "¿Olvidaste tu contraseña?",
      "auth.rememberMe": "Recordarme",
      "auth.alreadyHaveAccount": "¿Ya tienes una cuenta?",
      "auth.dontHaveAccount": "¿No tienes una cuenta?",
      
      // Dashboard
      "dashboard.overview": "Resumen",
      "dashboard.analytics": "Análisis",
      "dashboard.settings": "Configuración",
      "dashboard.profile": "Perfil",
      
      // Marketplace
      "marketplace.title": "Mercado",
      "marketplace.featured": "Destacados",
      "marketplace.categories": "Categorías",
      "marketplace.price": "Precio",
      "marketplace.rating": "Calificación",
      "marketplace.addToCart": "Agregar al Carrito",
      "marketplace.viewDetails": "Ver Detalles",
      
      // Admin
      "admin.dashboard": "Panel de Administración",
      "admin.users": "Usuarios",
      "admin.products": "Productos",
      "admin.orders": "Órdenes",
      "admin.reports": "Reportes",
      
      // Messages
      "message.loginSuccess": "Inicio de sesión exitoso",
      "message.loginError": "Error al iniciar sesión",
      "message.logoutSuccess": "Sesión cerrada exitosamente",
      "message.uploadSuccess": "Archivo subido exitosamente",
      "message.uploadError": "Error al subir archivo",
      "message.saveSuccess": "Cambios guardados exitosamente",
      "message.saveError": "Error al guardar cambios",
    }
  },
  fr: {
    translation: {
      // Navigation
      "nav.home": "Accueil",
      "nav.marketplace": "Marché",
      "nav.dashboard": "Tableau de bord",
      "nav.login": "Connexion",
      "nav.register": "S'inscrire",
      "nav.logout": "Déconnexion",
      
      // Common
      "common.loading": "Chargement...",
      "common.error": "Erreur",
      "common.success": "Succès",
      "common.cancel": "Annuler",
      "common.confirm": "Confirmer",
      "common.save": "Sauvegarder",
      "common.edit": "Modifier",
      "common.delete": "Supprimer",
      "common.create": "Créer",
      "common.update": "Mettre à jour",
      "common.search": "Rechercher",
      "common.filter": "Filtrer",
      "common.sort": "Trier",
      "common.upload": "Télécharger",
      "common.download": "Télécharger",
      
      // Auth
      "auth.signIn": "Se connecter",
      "auth.signUp": "S'inscrire",
      "auth.email": "Email",
      "auth.password": "Mot de passe",
      "auth.confirmPassword": "Confirmer le mot de passe",
      "auth.forgotPassword": "Mot de passe oublié?",
      "auth.rememberMe": "Se souvenir de moi",
      "auth.alreadyHaveAccount": "Vous avez déjà un compte?",
      "auth.dontHaveAccount": "Vous n'avez pas de compte?",
      
      // Dashboard
      "dashboard.overview": "Vue d'ensemble",
      "dashboard.analytics": "Analytiques",
      "dashboard.settings": "Paramètres",
      "dashboard.profile": "Profil",
      
      // Marketplace
      "marketplace.title": "Marché",
      "marketplace.featured": "En vedette",
      "marketplace.categories": "Catégories",
      "marketplace.price": "Prix",
      "marketplace.rating": "Évaluation",
      "marketplace.addToCart": "Ajouter au panier",
      "marketplace.viewDetails": "Voir les détails",
      
      // Admin
      "admin.dashboard": "Tableau de bord Admin",
      "admin.users": "Utilisateurs",
      "admin.products": "Produits",
      "admin.orders": "Commandes",
      "admin.reports": "Rapports",
      
      // Messages
      "message.loginSuccess": "Connexion réussie",
      "message.loginError": "Échec de la connexion",
      "message.logoutSuccess": "Déconnexion réussie",
      "message.uploadSuccess": "Fichier téléchargé avec succès",
      "message.uploadError": "Échec du téléchargement",
      "message.saveSuccess": "Modifications sauvegardées avec succès",
      "message.saveError": "Échec de la sauvegarde",
    }
  },
  th: {
    translation: {
      // Navigation
      "nav.home": "หน้าแรก",
      "nav.marketplace": "ตลาดออนไลน์",
      "nav.dashboard": "แดชบอร์ด",
      "nav.login": "เข้าสู่ระบบ",
      "nav.register": "สมัครสมาชิก",
      "nav.logout": "ออกจากระบบ",
      
      // Common
      "common.loading": "กำลังโหลด...",
      "common.error": "ข้อผิดพลาด",
      "common.success": "สำเร็จ",
      "common.cancel": "ยกเลิก",
      "common.confirm": "ยืนยัน",
      "common.save": "บันทึก",
      "common.edit": "แก้ไข",
      "common.delete": "ลบ",
      "common.create": "สร้าง",
      "common.update": "อัปเดต",
      "common.search": "ค้นหา",
      "common.filter": "กรอง",
      "common.sort": "เรียงลำดับ",
      "common.upload": "อัปโหลด",
      "common.download": "ดาวน์โหลด",
      
      // Auth
      "auth.signIn": "เข้าสู่ระบบ",
      "auth.signUp": "สมัครสมาชิก",
      "auth.email": "อีเมล",
      "auth.password": "รหัสผ่าน",
      "auth.confirmPassword": "ยืนยันรหัสผ่าน",
      "auth.forgotPassword": "ลืมรหัสผ่าน?",
      "auth.rememberMe": "จดจำฉัน",
      "auth.alreadyHaveAccount": "มีบัญชีอยู่แล้ว?",
      "auth.dontHaveAccount": "ยังไม่มีบัญชี?",
      
      // Dashboard
      "dashboard.overview": "ภาพรวม",
      "dashboard.analytics": "การวิเคราะห์",
      "dashboard.settings": "การตั้งค่า",
      "dashboard.profile": "โปรไฟล์",
      
      // Marketplace
      "marketplace.title": "ตลาดออนไลน์",
      "marketplace.featured": "สินค้าแนะนำ",
      "marketplace.categories": "หมวดหมู่",
      "marketplace.price": "ราคา",
      "marketplace.rating": "คะแนน",
      "marketplace.addToCart": "เพิ่มลงตะกร้า",
      "marketplace.viewDetails": "ดูรายละเอียด",
      
      // Admin
      "admin.dashboard": "แดชบอร์ดแอดมิน",
      "admin.users": "ผู้ใช้",
      "admin.products": "สินค้า",
      "admin.orders": "คำสั่งซื้อ",
      "admin.reports": "รายงาน",
      
      // Messages
      "message.loginSuccess": "เข้าสู่ระบบสำเร็จ",
      "message.loginError": "เข้าสู่ระบบไม่สำเร็จ",
      "message.logoutSuccess": "ออกจากระบบสำเร็จ",
      "message.uploadSuccess": "อัปโหลดไฟล์สำเร็จ",
      "message.uploadError": "อัปโหลดไฟล์ไม่สำเร็จ",
      "message.saveSuccess": "บันทึกการเปลี่ยนแปลงสำเร็จ",
      "message.saveError": "บันทึกการเปลี่ยนแปลงไม่สำเร็จ",
    }
  }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  })

export default i18n