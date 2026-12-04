import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from '@/components/ui/accordion';

export default function FAQ() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="relative pt-32 pb-20 bg-gradient-to-b from-background to-background/80">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-4xl font-bold mb-4"
          >
            Foire Aux Questions
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Trouvez les réponses aux questions les plus courantes sur RecruSmart.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-muted/30 flex-1">
        <div className="container mx-auto px-4 max-w-2xl">
          <Accordion type="multiple" className="space-y-4">
            <AccordionItem value="q1">
              <AccordionTrigger>Comment postuler à une offre ?</AccordionTrigger>
              <AccordionContent>
                Créez un compte candidat, complétez votre profil et cliquez sur « Postuler » sur l'offre qui vous intéresse.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger>Comment publier une offre d'emploi ?</AccordionTrigger>
              <AccordionContent>
                Créez un compte recruteur et utilisez l'interface de création d'offre dans votre tableau de bord.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger>Comment fonctionne le scoring ?</AccordionTrigger>
              <AccordionContent>
                Notre IA analyse automatiquement les CV et les compare aux exigences de l'offre pour attribuer un score précis.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger>Puis-je modifier mon profil après inscription ?</AccordionTrigger>
              <AccordionContent>
                Oui, vous pouvez mettre à jour vos informations à tout moment depuis votre tableau de bord personnel.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
}