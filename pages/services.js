import React from "react";
// nodejs library that concatenates classes
import classNames from "classnames";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";

// @material-ui/icons
import Power from "@material-ui/icons/Power";
import Build from "@material-ui/icons/Build";
import Warning from "@material-ui/icons/Warning";
import Security from "@material-ui/icons/Security";
import Home from "@material-ui/icons/Home";
import Business from "@material-ui/icons/Business";

// core components
import Header from "/components/Header/Header.js";
import Footer from "/components/Footer/Footer.js";
import GridContainer from "/components/Grid/GridContainer.js";
import GridItem from "/components/Grid/GridItem.js";
import Button from "/components/CustomButtons/Button.js";
import HeaderLinks from "/components/Header/HeaderLinks.js";
import Parallax from "/components/Parallax/Parallax.js";
import Card from "/components/Card/Card.js";
import CardBody from "/components/Card/CardBody.js";
import CardHeader from "/components/Card/CardHeader.js";
import InfoArea from "/components/InfoArea/InfoArea.js";

import styles from "/styles/jss/nextjs-material-kit/pages/landingPage.js";

const dashboardRoutes = [
  { path: "/landing", name: "Αρχική" },
  { path: "/services", name: "Υπηρεσίες" },
  { path: "/about", name: "Σχετικά" },
  { path: "/contact", name: "Επικοινωνία" }
];

const useStyles = makeStyles(styles);

export default function ServicesPage(props) {
  const classes = useStyles();
  const { ...rest } = props;
  
  const services = [
    {
      title: "Επισκευές",
      description: "Γρήγορη και αξιόπιστη επισκευή ηλεκτρικών προβλημάτων με πλήρη εγγύηση.",
      icon: "build",
      details: [
        "Επισκευή ηλεκτρικών συσκευών",
        "Αντικατάσταση καλωδίων",
        "Συντήρηση συστημάτων",
        "Διαγνωστικά προβλημάτων",
        "Άμεση εξυπηρέτηση"
      ]
    },
    {
      title: "Ανακαινίσεις",
      description: "Ανακαινίσεις σε οικιακούς και επαγγελματικούς χώρους με σύγχρονα υλικά.",
      icon: "home",
      details: [
        "Οικιακές ανακαινίσεις",
        "Επαγγελματικές ανακαινίσεις",
        "Σύγχρονα υλικά",
        "Πλήρης εγγύηση",
        "Σύγχρονος σχεδιασμός"
      ]
    },
    {
      title: "Αντικαταστάσεις Πίνακα",
      description: "Αντικαταστάσεις Πίνακα, Ρελέ και άλλων ηλεκτρικών συστημάτων.",
      icon: "power",
      details: [
        "Αντικατάσταση ηλεκτρικού πίνακα",
        "Αντικατάσταση ρελέ",
        "Αναβάθμιση συστημάτων",
        "Πιστοποιητικά Δ.Ε.Η.",
        "Σύγχρονα συστήματα"
      ]
    },
    {
      title: "Πιστοποιητικά Δ.Ε.Η.",
      description: "Έκδοση Πιστοποιητικών Δ.Ε.Η. για όλες τις ηλεκτρικές εγκαταστάσεις.",
      icon: "verified_user",
      details: [
        "Πιστοποιητικά Δ.Ε.Η.",
        "Έλεγχος εγκαταστάσεων",
        "Νομική συμμόρφωση",
        "Γρήγορη έκδοση",
        "Επίσημα έγγραφα"
      ]
    },
    {
      title: "Φωτισμοί",
      description: "Φωτισμούς σε εξωτερικούς και εσωτερικούς χώρους με σύγχρονα συστήματα.",
      icon: "star",
      details: [
        "Εσωτερικός φωτισμός",
        "Εξωτερικός φωτισμός",
        "Σύγχρονα συστήματα",
        "Ενεργειακά αποδοτικά",
        "Σχεδιασμός φωτισμού"
      ]
    },
    {
      title: "Άμεση Εξυπηρέτηση",
      description: "Πιστοποιημένοι τεχνικοί έτοιμοι να βοηθήσουν σε οποιαδήποτε απορία ή πρόβλημα.",
      icon: "warning",
      details: [
        "Άμεση εξυπηρέτηση",
        "Πιστοποιημένοι τεχνικοί",
        "Σε λίγα λεπτά στην πόρτα σας",
        "24/7 διαθεσιμότητα",
        "Επείγοντα προβλήματα"
      ]
    }
  ];

  return (
    <div>
      <Header
        color="transparent"
        routes={dashboardRoutes}
        brand="Electrobulb"
        rightLinks={<HeaderLinks />}
        fixed
        changeColorOnScroll={{
          height: 400,
          color: "white"
        }}
        {...rest}
      />
      <Parallax filter responsive image="/img/bg3.jpg">
        <div className={classes.container}>
          <GridContainer>
            <GridItem xs={12} sm={12} md={6}>
              <h1 className={classes.title}>Οι Υπηρεσίες μας</h1>
              <h4>
                Πλήρης γκάμα ηλεκτρικών υπηρεσιών για κάθε ανάγκη. 
                Εξειδικευμένοι επαγγελματίες με πολλά χρόνια εμπειρίας.
              </h4>
              <br />
              <Button
                color="warning"
                size="lg"
                href="/contact"
                style={{backgroundColor: '#ff9800', color: 'white'}}
              >
                <i className="fas fa-phone" />
                Ζητήστε προσφορά
              </Button>
            </GridItem>
          </GridContainer>
        </div>
      </Parallax>
      <div className={classNames(classes.main, classes.mainRaised)}>
        <div className={classes.container}>
          {/* Services Grid */}
          <div className={classes.section} style={{padding: '6rem 0'}}>
            <div className={classes.container}>
              <GridContainer>
                {services.map((service, index) => (
                  <GridItem xs={12} sm={12} md={6} key={index}>
                    <Card style={{height: '100%', marginBottom: '3rem', boxShadow: '0 8px 30px rgba(0,0,0,0.12)'}}>
                      <CardHeader color="warning" style={{backgroundColor: '#ff9800', padding: '2rem'}}>
                        <h4 style={{color: 'white', margin: 0, fontSize: '1.5rem'}}>{service.title}</h4>
                      </CardHeader>
                      <CardBody style={{padding: '3rem 2rem'}}>
                        <p style={{color: '#666', marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.6'}}>
                          {service.description}
                        </p>
                        <h5 style={{color: '#333', marginBottom: '1.5rem', fontSize: '1.2rem'}}>Συμπεριλαμβάνει:</h5>
                        <ul style={{color: '#666', paddingLeft: '1.5rem', marginBottom: '2rem'}}>
                          {service.details.map((detail, detailIndex) => (
                            <li key={detailIndex} style={{marginBottom: '0.8rem', fontSize: '1rem'}}>
                              {detail}
                            </li>
                          ))}
                        </ul>
                        <div style={{textAlign: 'center', marginTop: '2rem'}}>
                          <Button
                            color="warning"
                            size="lg"
                            href="/contact"
                            style={{backgroundColor: '#ff9800', color: 'white', padding: '12px 30px', fontSize: '1.1rem'}}
                          >
                            Επικοινωνία
                          </Button>
                        </div>
                      </CardBody>
                    </Card>
                  </GridItem>
                ))}
              </GridContainer>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div className={classes.section} style={{backgroundColor: '#f8f9fa', padding: '6rem 0'}}>
            <div className={classes.container}>
              <GridContainer justify="center">
                <GridItem xs={12} sm={12} md={8}>
                  <h2 className={classes.title} style={{color: '#333', textAlign: 'center', marginBottom: '1rem', fontSize: '2.5rem'}}>
                    Γιατί να επιλέξετε την Electrobulb;
                  </h2>
                  <h5 className={classes.description} style={{textAlign: 'center', color: '#666', fontSize: '1.2rem', marginBottom: '3rem'}}>
                    Αξιοπιστία, ποιότητα και επαγγελματισμός
                  </h5>
                </GridItem>
              </GridContainer>
              <GridContainer>
                <GridItem xs={12} sm={12} md={3}>
                  <InfoArea
                    title="15+ Χρόνια Εμπειρίας"
                    description="Πολλά χρόνια εμπειρίας στον κλάδο των ηλεκτρικών εγκαταστάσεων."
                    icon="schedule"
                    iconColor="warning"
                  />
                </GridItem>
                <GridItem xs={12} sm={12} md={3}>
                  <InfoArea
                    title="Πλήρης Εγγύηση"
                    description="Όλες οι εργασίες μας συνοδεύονται από πλήρη εγγύηση ποιότητας."
                    icon="verified_user"
                    iconColor="warning"
                  />
                </GridItem>
                <GridItem xs={12} sm={12} md={3}>
                  <InfoArea
                    title="24/7 Εξυπηρέτηση"
                    description="Διαθέσιμοι όλο το 24ωρο για επείγοντα ηλεκτρικά προβλήματα."
                    icon="schedule"
                    iconColor="warning"
                  />
                </GridItem>
                <GridItem xs={12} sm={12} md={3}>
                  <InfoArea
                    title="Αξιόπιστοι Τεχνίτες"
                    description="Επαγγελματίες τεχνίτες με πιστοποίηση και συνεχή εκπαίδευση."
                    icon="person"
                    iconColor="warning"
                  />
                </GridItem>
              </GridContainer>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
