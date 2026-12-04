import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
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
            Contactez-nous
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Vous avez des questions ? Notre équipe est là pour vous répondre.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-muted/30 flex-1">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeIn}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold">Nos coordonnées</h2>
            <p className="text-muted-foreground">
              N'hésitez pas à nous contacter par email ou téléphone, ou envoyez-nous directement un message via le formulaire.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary" />
                <span>contact@recrusmart.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" />
                <span>+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span>123 Rue de l'Innovation, 75001 Paris</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeIn}
          >
            <Card className="shadow-lg border-none">
              <CardContent className="p-6 space-y-4">
                <Input placeholder="Nom complet" />
                <Input type="email" placeholder="Adresse email" />
                <Textarea placeholder="Votre message" rows={4} />
                <Button className="w-full">
                  Envoyer le message
                  <Send className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}