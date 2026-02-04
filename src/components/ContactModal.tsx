import { useState, useEffect } from "react";
import { Mail, Send, CheckCircle, XCircle, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '@/config/emailjs';

const ContactModal = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  
  const [emailValidation, setEmailValidation] = useState({
    isValid: false,
    isChecking: false,
    message: "",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Email validation en temps réel
  useEffect(() => {
    if (formData.email) {
      setEmailValidation({ isValid: false, isChecking: true, message: t("contact.modal.validating") });
      
      const timeoutId = setTimeout(() => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailRegex.test(formData.email);
        
        if (isValid) {
          // Vérification plus poussée
          const domain = formData.email.split('@')[1];
          const commonDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'live.com', 'icloud.com', 'protonmail.com'];
          const isCommonDomain = commonDomains.includes(domain.toLowerCase());
          
          if (isCommonDomain) {
            setEmailValidation({ 
              isValid: true, 
              isChecking: false, 
              message: t("contact.modal.valid") 
            });
          } else {
            setEmailValidation({ 
              isValid: true, 
              isChecking: false, 
              message: t("contact.modal.validCustom") 
            });
          }
        } else {
          setEmailValidation({ 
            isValid: false, 
            isChecking: false, 
            message: t("contact.modal.invalid") 
          });
        }
      }, 500);
      
      return () => clearTimeout(timeoutId);
    } else {
      setEmailValidation({ isValid: false, isChecking: false, message: "" });
    }
  }, [formData.email]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error(t("contact.modal.errors.fillAll"));
      return;
    }

    if (!emailValidation.isValid) {
      toast.error(t("contact.modal.errors.invalidEmail"));
      return;
    }

    setIsSubmitting(true);

    try {
      // Vérifier si EmailJS est configuré
      if (EMAILJS_CONFIG.PUBLIC_KEY === 'your_public_key' || 
          EMAILJS_CONFIG.SERVICE_ID === 'service_erjotcine' || 
          EMAILJS_CONFIG.TEMPLATE_ID === 'template_contact') {
        throw new Error('EmailJS non configuré - Veuillez configurer EmailJS avec vos vraies clés');
      }

      // Configuration EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: EMAILJS_CONFIG.TO_EMAIL,
        reply_to: formData.email,
        subject: `Nouveau message de contact - ${formData.name}`,
        // Ajout de l'adresse de destination pour le template
        to_name: 'Erjot CINE',
        user_email: EMAILJS_CONFIG.TO_EMAIL,
      };

      // Envoi de l'email
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID, 
        EMAILJS_CONFIG.TEMPLATE_ID, 
        templateParams, 
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      
      toast.success(t("contact.modal.success"));
      setFormData({ name: "", email: "", message: "" });
      setEmailValidation({ isValid: false, isChecking: false, message: "" });
      
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      
      // Messages d'erreur plus spécifiques
      let errorMessage = t("contact.modal.errors.sendError");
      
      if (error instanceof Error) {
        console.log('Message d\'erreur:', error.message);
        console.log('Type d\'erreur:', error.constructor.name);
        
        if (error.message.includes('EmailJS non configuré')) {
          errorMessage = t("contact.modal.errors.notConfigured");
        } else if (error.message.includes('recipients address is empty')) {
          errorMessage = t("contact.modal.errors.emptyRecipient");
        } else if (error.message.includes('Invalid email')) {
          errorMessage = t("contact.modal.errors.invalidEmailFormat");
        } else if (error.message.includes('Service not found') || error.message.includes('service_erjotcine')) {
          errorMessage = t("contact.modal.errors.serviceNotFound");
        } else if (error.message.includes('Template not found') || error.message.includes('template_contact')) {
          errorMessage = t("contact.modal.errors.templateNotFound");
        } else if (error.message.includes('Invalid public key') || error.message.includes('your_public_key')) {
          errorMessage = t("contact.modal.errors.invalidKey");
        } else if (error.message.includes('Failed to fetch') || error.message.includes('Network')) {
          errorMessage = t("contact.modal.errors.networkError");
        } else {
          errorMessage = `Erreur: ${error.message}`;
        }
      } else if (typeof error === 'object' && error !== null) {
        console.log('Erreur objet:', error);
        errorMessage = `Erreur: ${JSON.stringify(error)}`;
      }
      
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-card/30">
      <div className="container mx-auto px-4 text-center">
        <div className="animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("contact.title")} <span className="text-gradient">{t("contact.subtitle")}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {t("contact.description")}
          </p>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="glow-effect animate-glow-pulse">
                <Mail className="w-5 h-5 mr-2" />
                {t("contact.contactMe")}
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-effect sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl">{t("contact.modal.title")}</DialogTitle>
                <DialogDescription>
                  {t("contact.modal.description")}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div>
                  <Label htmlFor="name">{t("contact.modal.name")}</Label>
                  <Input
                    id="name"
                    placeholder={t("contact.modal.namePlaceholder")}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="mt-1"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">{t("contact.modal.email")}</Label>
                  <div className="relative">
                    <Input
                      id="email"
                      type="email"
                      placeholder={t("contact.modal.emailPlaceholder")}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={`mt-1 pr-10 ${
                        emailValidation.isValid 
                          ? 'border-green-500 focus:border-green-500' 
                          : emailValidation.message && !emailValidation.isValid 
                            ? 'border-red-500 focus:border-red-500' 
                            : ''
                      }`}
                      required
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      {emailValidation.isChecking ? (
                        <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                      ) : emailValidation.isValid ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : emailValidation.message && !emailValidation.isValid ? (
                        <XCircle className="w-4 h-4 text-red-500" />
                      ) : null}
                    </div>
                  </div>
                  {emailValidation.message && (
                    <p className={`text-sm mt-1 ${
                      emailValidation.isValid ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {emailValidation.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="message">{t("contact.modal.message")}</Label>
                  <Textarea
                    id="message"
                    placeholder={t("contact.modal.messagePlaceholder")}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="mt-1 min-h-[120px]"
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full glow-effect" 
                  disabled={isSubmitting || !emailValidation.isValid}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t("contact.modal.sending")}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      {t("contact.modal.send")}
                    </>
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default ContactModal;
