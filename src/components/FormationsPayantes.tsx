import { useState, useEffect } from "react";
import { ShoppingCart, Clock, TrendingUp, Loader2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";
import { supabase, Formation } from "@/config/supabase";
import { toast } from "sonner";

const FormationsPayantes = () => {
  const { t, i18n } = useTranslation();
  const [formations, setFormations] = useState<Formation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);

  // Fonction pour obtenir le texte traduit selon la langue
  const getTranslatedText = (
    defaultText: string,
    frText?: string,
    enText?: string,
    htText?: string
  ): string => {
    const lang = i18n.language;
    if (lang === 'fr' && frText) return frText;
    if (lang === 'en' && enText) return enText;
    if (lang === 'ht' && htText) return htText;
    return defaultText;
  };

  // Charger les formations depuis Supabase
  useEffect(() => {
    const fetchFormations = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data, error: supabaseError } = await supabase
          .from('formations')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        if (supabaseError) {
          throw supabaseError;
        }

        setFormations(data || []);
      } catch (err) {
        console.error('Erreur lors du chargement des formations:', err);
        setError(
          err instanceof Error 
            ? err.message 
            : t('formations.errors.loadFailed')
        );
        toast.error(t('formations.errors.loadFailed'));
      } finally {
        setLoading(false);
      }
    };

    fetchFormations();
  }, [t]);

  // Gérer l'achat via Stripe
  const handlePurchase = async (formation: Formation) => {
    try {
      setProcessingId(formation.id);
      
      // Appeler l'API Vercel pour créer la session Stripe Checkout
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: formation.stripe_price_id,
          formationId: formation.id,
          formationTitle: getTranslatedText(
            formation.title,
            formation.title_fr,
            formation.title_en,
            formation.title_ht
          ),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || t('formations.errors.checkoutFailed'));
      }

      const { sessionId, url } = await response.json();

      if (!url) {
        throw new Error(t('formations.errors.noCheckoutUrl'));
      }

      // Rediriger vers Stripe Checkout
      window.location.href = url;
    } catch (err) {
      console.error('Erreur lors de la création de la session Stripe:', err);
      toast.error(
        err instanceof Error 
          ? err.message 
          : t('formations.errors.checkoutFailed')
      );
      setProcessingId(null);
    }
  };

  // Obtenir la couleur du badge selon le niveau
  const getLevelBadgeVariant = (level: string): "default" | "secondary" | "outline" => {
    switch (level) {
      case 'débutant':
        return 'default';
      case 'intermédiaire':
        return 'secondary';
      case 'avancé':
        return 'outline';
      default:
        return 'default';
    }
  };

  // Obtenir le texte traduit du niveau
  const getLevelText = (level: string): string => {
    return t(`formations.level.${level}`) || level;
  };

  if (loading) {
    return (
      <section id="formations" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {t("formations.title")} <span className="text-gradient">{t("formations.subtitle")}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("formations.description")}
            </p>
          </div>
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-3 text-muted-foreground">{t("formations.loading")}</span>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="formations" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {t("formations.title")} <span className="text-gradient">{t("formations.subtitle")}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("formations.description")}
            </p>
          </div>
          <div className="flex flex-col justify-center items-center py-20">
            <AlertCircle className="w-12 h-12 text-destructive mb-4" />
            <p className="text-destructive text-lg">{error}</p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => window.location.reload()}
            >
              {t("formations.retry")}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="formations" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("formations.title")} <span className="text-gradient">{t("formations.subtitle")}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("formations.description")}
          </p>
        </div>

        {formations.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              {t("formations.noFormations")}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {formations.map((formation, index) => {
              const title = getTranslatedText(
                formation.title,
                formation.title_fr,
                formation.title_en,
                formation.title_ht
              );
              const description = getTranslatedText(
                formation.description,
                formation.description_fr,
                formation.description_en,
                formation.description_ht
              );
              const duration = getTranslatedText(
                formation.duration,
                formation.duration_fr,
                formation.duration_en,
                formation.duration_ht
              );

              return (
                <Card
                  key={formation.id}
                  className="glass-effect hover-lift group animate-scale-in flex flex-col"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="p-0">
                    {formation.image_url && (
                      <div className="relative overflow-hidden rounded-t-lg h-48">
                        <img
                          src={formation.image_url}
                          alt={title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                        <div className="absolute top-4 right-4">
                          <Badge variant={getLevelBadgeVariant(formation.level)}>
                            {getLevelText(formation.level)}
                          </Badge>
                        </div>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="p-6 flex-grow">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {title}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {description}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>{getLevelText(formation.level)}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 flex flex-col gap-3">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-3xl font-bold text-primary">
                        ${Number(formation.price).toFixed(2)}
                      </span>
                      <span className="text-sm text-muted-foreground">USD</span>
                    </div>
                    <Button
                      className="w-full glow-effect"
                      onClick={() => handlePurchase(formation)}
                      disabled={processingId === formation.id}
                    >
                      {processingId === formation.id ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          {t("formations.processing")}
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          {t("formations.buyNow", {
                            price: Number(formation.price).toFixed(2),
                          })}
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default FormationsPayantes;
