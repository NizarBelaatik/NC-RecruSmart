import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Globe, Users, Sparkles } from 'lucide-react';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const features = [
    {
      icon: <Globe className="h-10 w-10 text-primary" />,
      title: 'Portée Internationale',
      description:
        "RecruSmart connecte les talents du monde entier avec des entreprises ambitieuses."
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: 'Communauté Active',
      description:
        "Des milliers de candidats et recruteurs utilisent déjà notre plateforme pour trouver leur match parfait."
    },
    {
      icon: <Sparkles className="h-10 w-10 text-primary" />,
      title: 'Innovation',
      description:
        "Nous utilisons l'intelligence artificielle pour accélérer et améliorer votre processus de recrutement."
    }
  ];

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
            À propos de RecruSmart
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            RecruSmart est une plateforme innovante qui simplifie la rencontre entre candidats et entreprises grâce à la technologie.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-muted/30 flex-1">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Notre Mission</h2>
            <p className="text-muted-foreground">
              Simplifier le processus de recrutement en connectant les meilleurs talents aux entreprises visionnaires.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, delay: index * 0.2 }
                  }
                }}
              >
                <Card className="h-full border-none shadow-lg bg-card hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8 flex flex-col items-center text-center">
                    <div className="rounded-full p-4 bg-primary/10 mb-6">{item.icon}</div>
                    <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}