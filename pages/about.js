import React from "react";
// nodejs library that concatenates classes
import classNames from "classnames";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";

// @material-ui/icons
import Person from "@material-ui/icons/Person";
import Business from "@material-ui/icons/Business";
import Star from "@material-ui/icons/Star";
import CheckCircle from "@material-ui/icons/CheckCircle";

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

export default function AboutPage(props) {
  const classes = useStyles();
  const { ...rest } = props;

  const teamMembers = [
    {
      name: "Γιάννης Παπαδόπουλος",
      position: "Κύριος Ηλεκτρολόγος",
      experience: "15+ χρόνια εμπειρίας",
      description: "Εξειδικευμένος σε βιομηχανικές εγκαταστάσεις και συστήματα ασφαλείας.",
      image: "/img/faces/marc.jpg"
    },
    {
      name: "Μαρία Κωνσταντίνου",
      position: "Ηλεκτρολόγος",
      experience: "10+ χρόνια εμπειρίας",
      description: "Ειδικεύεται σε κατοικιακές εγκαταστάσεις και επισκευές.",
      image: "/img/faces/avatar.jpg"
    },
    {
      name: "Νίκος Αντωνίου",
      position: "Τεχνικός",
      experience: "8+ χρόνια εμπειρίας",
      description: "Εξειδικευμένος σε συστήματα φωτισμού και αυτοματισμού.",
      image: "/img/faces/christian.jpg"
    }
  ];

  const achievements = [
    "40+ Χρόνια Εμπειρίας",
    "1000+ Ευχαριστημένοι Πελάτες",
    "Πιστοποιημένοι Τεχνικοί",
    "Άμεση Εξυπηρέτηση"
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
      <Parallax filter responsive image="/img/bg4.jpg">
        <div className={classes.container}>
          <GridContainer>
            <GridItem xs={12} sm={12} md={6}>
              <h1 className={classes.title}>Σχετικά με εμάς</h1>
              <h4>
                Η Electrobulb, με εμπειρία άνω των 40 ετών και απόλυτη δέσμευση στην άριστη εξυπηρέτηση, 
                σας προσφέρει ολοκληρωμένες ηλεκτρολογικές λύσεις στις πιο ανταγωνιστικές τιμές της αγοράς.
              </h4>
            </GridItem>
          </GridContainer>
        </div>
      </Parallax>
      <div className={classNames(classes.main, classes.mainRaised)}>
        <div className={classes.container}>
          {/* Company Story */}
          <div className={classes.section}>
            <GridContainer justify="center">
              <GridItem xs={12} sm={12} md={8}>
                <h2 className={classes.title} style={{color: '#333', textAlign: 'center'}}>
                  Η Ιστορία μας
                </h2>
                <h5 className={classes.description} style={{textAlign: 'center', color: '#666'}}>
                  Από το 2008 εξυπηρετούμε την Αττική με επαγγελματισμό και αξιοπιστία
                </h5>
              </GridItem>
            </GridContainer>
            <div>
              <GridContainer>
                <GridItem xs={12} sm={12} md={8}>
                  <Card>
                    <CardBody>
                      <p style={{color: '#666', fontSize: '1.1rem', lineHeight: '1.8'}}>
                        Η <strong style={{color: '#ff9800'}}>Electrobulb</strong> είναι μια επιχείρηση με εμπειρία άνω των 40 ετών 
                        στον κλάδο των ηλεκτρικών εγκαταστάσεων. Από την ίδρυσή της, έχουμε αναπτυχθεί σε μια από τις πιο 
                        αξιόπιστες επιχειρήσεις ηλεκτρικών υπηρεσιών στην Ελλάδα.
                      </p>
                      <p style={{color: '#666', fontSize: '1.1rem', lineHeight: '1.8'}}>
                        Η φιλοσοφία μας βασίζεται στην ποιότητα, την αξιοπιστία και την εξυπηρέτηση του πελάτη. 
                        Κάθε έργο που αναλαμβάνουμε εκτελείται με την υψηλότερη προσοχή στις λεπτομέρειες και 
                        σύμφωνα με όλα τα ασφαλιστικά πρότυπα.
                      </p>
                      <p style={{color: '#666', fontSize: '1.1rem', lineHeight: '1.8'}}>
                        Σήμερα, η ομάδα μας αποτελείται από πιστοποιημένους τεχνίτες που διασφαλίζουν την άρτια 
                        εργασία μας κάθε φορά και είναι έτοιμοι να βοηθήσουν σε οποιαδήποτε απορία ή πρόβλημα.
                      </p>
                    </CardBody>
                  </Card>
                </GridItem>
                <GridItem xs={12} sm={12} md={4}>
                  <Card style={{height: '100%'}}>
                    <CardHeader color="warning" style={{backgroundColor: '#ff9800'}}>
                      <h4 style={{color: 'white', margin: 0}}>Τα Επιτεύγματά μας</h4>
                    </CardHeader>
                    <CardBody>
                      {achievements.map((achievement, index) => (
                        <div key={index} style={{display: 'flex', alignItems: 'center', marginBottom: '1rem'}}>
                          <CheckCircle style={{color: '#ff9800', marginRight: '0.5rem'}} />
                          <span style={{color: '#666'}}>{achievement}</span>
                        </div>
                      ))}
                    </CardBody>
                  </Card>
                </GridItem>
              </GridContainer>
            </div>
          </div>

          {/* Team Section */}
          <div className={classes.section} style={{backgroundColor: '#f5f5f5'}}>
            <GridContainer justify="center">
              <GridItem xs={12} sm={12} md={8}>
                <h2 className={classes.title} style={{color: '#333', textAlign: 'center'}}>
                  Η Ομάδα μας
                </h2>
                <h5 className={classes.description} style={{textAlign: 'center', color: '#666'}}>
                  Έμπειροι επαγγελματίες που εργάζονται για την ικανοποίησή σας
                </h5>
              </GridItem>
            </GridContainer>
            <div>
              <GridContainer>
                {teamMembers.map((member, index) => (
                  <GridItem xs={12} sm={12} md={4} key={index}>
                    <Card style={{textAlign: 'center', height: '100%'}}>
                      <CardBody>
                        <img 
                          src={member.image} 
                          alt={member.name}
                          style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginBottom: '1rem'
                          }}
                        />
                        <h4 style={{color: '#333', marginBottom: '0.5rem'}}>{member.name}</h4>
                        <h5 style={{color: '#ff9800', marginBottom: '0.5rem'}}>{member.position}</h5>
                        <p style={{color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem'}}>
                          {member.experience}
                        </p>
                        <p style={{color: '#666', fontSize: '0.9rem'}}>
                          {member.description}
                        </p>
                      </CardBody>
                    </Card>
                  </GridItem>
                ))}
              </GridContainer>
            </div>
          </div>

          {/* Values Section */}
          <div className={classes.section}>
            <GridContainer justify="center">
              <GridItem xs={12} sm={12} md={8}>
                <h2 className={classes.title} style={{color: '#333', textAlign: 'center'}}>
                  Οι Αξίες μας
                </h2>
                <h5 className={classes.description} style={{textAlign: 'center', color: '#666'}}>
                  Αυτό που μας καθοδηγεί κάθε μέρα
                </h5>
              </GridItem>
            </GridContainer>
            <div>
              <GridContainer>
                <GridItem xs={12} sm={12} md={3}>
                  <InfoArea
                    title="Ποιότητα"
                    description="Χρησιμοποιούμε μόνο υλικά υψηλής ποιότητας και ακολουθούμε τα υψηλότερα πρότυπα."
                    icon="star"
                    iconColor="warning"
                  />
                </GridItem>
                <GridItem xs={12} sm={12} md={3}>
                  <InfoArea
                    title="Αξιοπιστία"
                    description="Είμαστε πάντα εγκαίρως και εκτελούμε τις εργασίες μας σύμφωνα με το πρόγραμμα."
                    icon="schedule"
                    iconColor="warning"
                  />
                </GridItem>
                <GridItem xs={12} sm={12} md={3}>
                  <InfoArea
                    title="Επαγγελματισμός"
                    description="Όλοι οι τεχνίτες μας είναι πιστοποιημένοι και συνεχώς εκπαιδευόμενοι."
                    icon="engineering"
                    iconColor="warning"
                  />
                </GridItem>
                <GridItem xs={12} sm={12} md={3}>
                  <InfoArea
                    title="Εξυπηρέτηση"
                    description="Ο πελάτης είναι πάντα στην πρώτη θέση. Εξυπηρετούμε με χαμόγελο και προσοχή."
                    icon="person"
                    iconColor="warning"
                  />
                </GridItem>
              </GridContainer>
            </div>
          </div>

          {/* Call to Action */}
          <div className={classes.section} style={{backgroundColor: '#ff9800', textAlign: 'center'}}>
            <GridContainer justify="center">
              <GridItem xs={12} sm={12} md={8}>
                <h2 style={{color: 'white', marginBottom: '1rem'}}>
                  Έτοιμοι να εξυπηρετήσουμε τις ανάγκες σας;
                </h2>
                <h4 style={{color: 'white', marginBottom: '2rem'}}>
                  Επικοινωνήστε μαζί μας για δωρεάν εκτίμηση κόστους
                </h4>
                <Button
                  color="white"
                  size="lg"
                  href="/contact"
                  style={{backgroundColor: 'white', color: '#ff9800'}}
                >
                  <i className="fas fa-phone" />
                  Επικοινωνία
                </Button>
              </GridItem>
            </GridContainer>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
