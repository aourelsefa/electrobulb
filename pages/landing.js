import React from "react";
// nodejs library that concatenates classes
import classNames from "classnames";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";

// @material-ui/icons
import Phone from "@material-ui/icons/Phone";
import Email from "@material-ui/icons/Email";
import LocationOn from "@material-ui/icons/LocationOn";
import Star from "@material-ui/icons/Star";
import CheckCircle from "@material-ui/icons/CheckCircle";
import Security from "@material-ui/icons/Security";
import Build from "@material-ui/icons/Build";
import Power from "@material-ui/icons/Power";
import Warning from "@material-ui/icons/Warning";
import Home from "@material-ui/icons/Home";
import Business from "@material-ui/icons/Business";
import Schedule from "@material-ui/icons/Schedule";
import VerifiedUser from "@material-ui/icons/VerifiedUser";
import AccessTime from "@material-ui/icons/AccessTime";
import Person from "@material-ui/icons/Person";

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
  { path: "/services", name: "Υπηρεσίες" },
  { path: "/about", name: "Σχετικά" },
  { path: "/contact", name: "Επικοινωνία" }
];

const useStyles = makeStyles(styles);

export default function LandingPage(props) {
  const classes = useStyles();
  const { ...rest } = props;

  const services = [
    {
      title: "Επισκευές",
      description: "Γρήγορη και αξιόπιστη επισκευή ηλεκτρικών προβλημάτων με πλήρη εγγύηση.",
      icon: <Build style={{fontSize: '3rem', color: '#ff9800'}} />,
      features: ["Επισκευή ηλεκτρικών συσκευών", "Αντικατάσταση καλωδίων", "Συντήρηση συστημάτων", "Διαγνωστικά προβλημάτων"]
    },
    {
      title: "Ανακαινίσεις",
      description: "Ανακαινίσεις σε οικιακούς και επαγγελματικούς χώρους με σύγχρονα υλικά.",
      icon: <Home style={{fontSize: '3rem', color: '#ff9800'}} />,
      features: ["Οικιακές ανακαινίσεις", "Επαγγελματικές ανακαινίσεις", "Σύγχρονα υλικά", "Πλήρης εγγύηση"]
    },
    {
      title: "Αντικαταστάσεις Πίνακα",
      description: "Αντικαταστάσεις Πίνακα, Ρελέ και άλλων ηλεκτρικών συστημάτων.",
      icon: <Power style={{fontSize: '3rem', color: '#ff9800'}} />,
      features: ["Αντικατάσταση ηλεκτρικού πίνακα", "Αντικατάσταση ρελέ", "Αναβάθμιση συστημάτων", "Πιστοποιητικά Δ.Ε.Η."]
    },
    {
      title: "Πιστοποιητικά Δ.Ε.Η.",
      description: "Έκδοση Πιστοποιητικών Δ.Ε.Η. για όλες τις ηλεκτρικές εγκαταστάσεις.",
      icon: <VerifiedUser style={{fontSize: '3rem', color: '#ff9800'}} />,
      features: ["Πιστοποιητικά Δ.Ε.Η.", "Έλεγχος εγκαταστάσεων", "Νομική συμμόρφωση", "Γρήγορη έκδοση"]
    },
    {
      title: "Φωτισμοί",
      description: "Φωτισμούς σε εξωτερικούς και εσωτερικούς χώρους με σύγχρονα συστήματα.",
      icon: <Star style={{fontSize: '3rem', color: '#ff9800'}} />,
      features: ["Εσωτερικός φωτισμός", "Εξωτερικός φωτισμός", "Σύγχρονα συστήματα", "Ενεργειακά αποδοτικά"]
    },
    {
      title: "Άμεση Εξυπηρέτηση",
      description: "Πιστοποιημένοι τεχνικοί έτοιμοι να βοηθήσουν σε οποιαδήποτε απορία ή πρόβλημα.",
      icon: <Warning style={{fontSize: '3rem', color: '#ff9800'}} />,
      features: ["Άμεση εξυπηρέτηση", "Πιστοποιημένοι τεχνικοί", "Σε λίγα λεπτά στην πόρτα σας", "24/7 διαθεσιμότητα"]
    }
  ];

  const achievements = [
    { number: "40+", label: "Χρόνια Εμπειρίας" },
    { number: "1000+", label: "Ευχαριστημένοι Πελάτες" },
    { number: "24/7", label: "Εξυπηρέτηση" },
    { number: "100%", label: "Πιστοποιημένοι Τεχνικοί" }
  ];

  const testimonials = [
    {
      name: "Μαρία Παπαδοπούλου",
      location: "Αθήνα",
      text: "Εξαιρετική εξυπηρέτηση! Έλυσαν το πρόβλημα με τον ηλεκτρικό πίνακα γρήγορα και επαγγελματικά.",
      rating: 5
    },
    {
      name: "Γιάννης Κωνσταντίνου",
      location: "Πειραιάς",
      text: "Αξιόπιστοι και γρήγοροι. Εγκατέστησαν το σύστημα ασφαλείας στο κατάστημά μας με άριστη ποιότητα.",
      rating: 5
    },
    {
      name: "Ελένη Αντωνίου",
      location: "Καλλιθέα",
      text: "24/7 διαθέσιμοι για επείγοντα! Με βοήθησαν σε δύσκολη στιγμή και με λογική τιμή.",
      rating: 5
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
      
      {/* Hero Section */}
      <Parallax filter responsive image="/img/landing-bg.jpg">
        <div className={classes.container}>
          <GridContainer>
            <GridItem xs={12} sm={12} md={6}>
              <div style={{position: 'relative'}}>
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  left: '-20px',
                  width: '100px',
                  height: '100px',
                  background: 'linear-gradient(45deg, #ff9800, #ff5722)',
                  borderRadius: '50%',
                  opacity: '0.1'
                }}></div>
                <h1 className={classes.title} style={{
                  fontSize: '3.5rem', 
                  fontWeight: 'bold',
                  background: 'linear-gradient(45deg, #ffffff, #ff9800)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 0 30px rgba(255,152,0,0.3)'
                }}>
                  Electrobulb
                </h1>
                <h2 style={{
                  color: '#ff9800', 
                  fontWeight: 'bold', 
                  fontSize: '2rem', 
                  marginBottom: '1rem',
                  textShadow: '0 2px 10px rgba(0,0,0,0.3)'
                }}>
                  Ηλεκτρολόγος Κοντά Σου
                </h2>
                <h4 style={{
                  fontSize: '1.2rem', 
                  lineHeight: '1.6', 
                  marginBottom: '2rem',
                  textShadow: '0 1px 5px rgba(0,0,0,0.3)'
                }}>
                  Η Electrobulb, με εμπειρία άνω των 40 ετών και απόλυτη δέσμευση στην άριστη εξυπηρέτηση, 
                  σας προσφέρει ολοκληρωμένες ηλεκτρολογικές λύσεις στις πιο ανταγωνιστικές τιμές της αγοράς.
              </h4>
                <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
                  <Button
                    color="warning"
                    size="lg"
                    href="/contact"
                    style={{
                      background: 'linear-gradient(45deg, #ff9800, #ff5722)',
                      color: 'white', 
                      padding: '15px 30px', 
                      fontSize: '1.1rem', 
                      borderRadius: '25px', 
                      boxShadow: '0 8px 25px rgba(255,152,0,0.4)',
                      transform: 'translateY(0)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <i className="fas fa-phone" style={{marginRight: '0.5rem'}} />
                    Επικοινωνία
                  </Button>
              <Button
                    color="transparent"
                size="lg"
                    href="/services"
                    style={{
                      color: 'white', 
                      border: '2px solid rgba(255,255,255,0.8)', 
                      padding: '15px 30px', 
                      fontSize: '1.1rem', 
                      borderRadius: '25px',
                      backdropFilter: 'blur(10px)',
                      background: 'rgba(255,255,255,0.1)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <i className="fas fa-info-circle" style={{marginRight: '0.5rem'}} />
                    Υπηρεσίες
              </Button>
                </div>
              </div>
            </GridItem>
            <GridItem xs={12} sm={12} md={6}>
              <div style={{textAlign: 'center', padding: '2rem'}}>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: '25px',
                  padding: '3rem 2rem',
                  backdropFilter: 'blur(15px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  boxShadow: '0 15px 50px rgba(0,0,0,0.2)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-50px',
                    right: '-50px',
                    width: '100px',
                    height: '100px',
                    background: 'linear-gradient(45deg, #ff9800, #ff5722)',
                    borderRadius: '50%',
                    opacity: '0.1'
                  }}></div>
                  <h3 style={{color: 'white', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 'bold'}}>
                    Κάλεστε μας
                  </h3>
                  <h2 style={{
                    color: '#ff9800', 
                    fontSize: '2.5rem', 
                    marginBottom: '0.5rem',
                    textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                    fontWeight: 'bold'
                  }}>
                    6984285085
                  </h2>
                  <h2 style={{
                    color: '#ff9800', 
                    fontSize: '2.5rem', 
                    marginBottom: '1rem',
                    textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                    fontWeight: 'bold'
                  }}>
                    6983915704
                  </h2>
                  <p style={{
                    color: 'white',
                    fontSize: '1.1rem',
                    fontWeight: '500'
                  }}>
                    Ηλεκτρολόγος άμεσα κοντά σας
                  </p>
                </div>
              </div>
            </GridItem>
          </GridContainer>
        </div>
      </Parallax>

      <div className={classNames(classes.main, classes.mainRaised)}>
        <div className={classes.container}>
          
          {/* Achievements Section */}
          <div className={classes.section} style={{
            background: '#f8f9fa', 
            padding: '5rem 0'
          }}>
            <div className={classes.container}>
              <GridContainer justify="center">
                <GridItem xs={12} sm={12} md={8}>
                  <h2 style={{
                    color: '#333', 
                    textAlign: 'center', 
                    marginBottom: '4rem', 
                    fontSize: '2.2rem',
                    fontWeight: '300',
                    letterSpacing: '1px'
                  }}>
                    Τα Επιτεύγματά μας
                  </h2>
                </GridItem>
              </GridContainer>
              <GridContainer>
                {achievements.map((achievement, index) => (
                  <GridItem xs={12} sm={6} md={3} key={index}>
                    <div style={{
                      textAlign: 'center', 
                      padding: '2rem 1rem',
                      background: 'white',
                      borderRadius: '12px',
                      border: '1px solid rgba(255,152,0,0.1)',
                      margin: '0.5rem',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 20px rgba(0,0,0,0.05)',
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        position: 'absolute',
                        top: '0',
                        left: '0',
                        width: '100%',
                        height: '3px',
                        background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                      }}></div>
                      <h1 style={{
                        color: '#ff9800', 
                        fontSize: '3rem', 
                        margin: '1rem 0 0.5rem 0', 
                        fontWeight: '700',
                        lineHeight: '1'
                      }}>
                        {achievement.number}
                      </h1>
                      <h4 style={{
                        color: '#666', 
                        margin: 0, 
                        fontSize: '1rem',
                        fontWeight: '400',
                        letterSpacing: '0.5px'
                      }}>
                        {achievement.label}
                      </h4>
                    </div>
                  </GridItem>
                ))}
              </GridContainer>
            </div>
          </div>

          {/* Services Section */}
          <div className={classes.section} style={{padding: '6rem 0', background: 'white'}}>
            <div className={classes.container}>
              <GridContainer justify="center">
                <GridItem xs={12} sm={12} md={8}>
                  <h2 style={{
                    color: '#333', 
                    textAlign: 'center', 
                    marginBottom: '1rem', 
                    fontSize: '2.2rem', 
                    fontWeight: '300',
                    letterSpacing: '1px'
                  }}>
                    Οι Υπηρεσίες μας
                  </h2>
                  <h5 className={classes.description} style={{
                    textAlign: 'center', 
                    color: '#666', 
                    fontSize: '1.1rem', 
                    marginBottom: '4rem', 
                    lineHeight: '1.6',
                    fontWeight: '300'
                  }}>
                    Η Electrobulb σας προσφέρει ολοκληρωμένες ηλεκτρολογικές λύσεις στις πιο ανταγωνιστικές τιμές της αγοράς
                  </h5>
                </GridItem>
              </GridContainer>
              
              {/* Services Grid - 2 cards per row */}
              <GridContainer>
                {services.map((service, index) => (
                  <GridItem xs={12} sm={12} md={6} key={index}>
                    <div style={{
                      background: 'white',
                      padding: '3rem 2.5rem',
                      borderRadius: '16px',
                      boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
                      border: '1px solid rgba(255,152,0,0.1)',
                      margin: '1rem 0',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      overflow: 'hidden',
                      height: '100%'
                    }}>
                      {/* Top accent line */}
                      <div style={{
                        position: 'absolute',
                        top: '0',
                        left: '0',
                        width: '100%',
                        height: '4px',
                        background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                      }}></div>
                      
                      {/* Icon */}
                      <div style={{
                        marginBottom: '2rem',
                        color: '#ff9800',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        {service.icon}
                        <h3 style={{
                          color: '#333', 
                          fontSize: '1.4rem', 
                          fontWeight: '500', 
                          margin: '0 0 0 1rem',
                          letterSpacing: '0.5px'
                        }}>
                          {service.title}
                        </h3>
                      </div>
                      
                      {/* Description */}
                      <p style={{
                        color: '#666', 
                        fontSize: '1rem', 
                        lineHeight: '1.6', 
                        marginBottom: '2rem',
                        fontWeight: '300'
                      }}>
                        {service.description}
                      </p>
                      
                      {/* Features */}
                      <div style={{marginBottom: '2rem'}}>
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '0.8rem',
                            fontSize: '0.9rem',
                            color: '#666'
                          }}>
                            <div style={{
                              width: '6px',
                              height: '6px',
                              borderRadius: '50%',
                              background: '#ff9800',
                              marginRight: '1rem',
                              flexShrink: 0
                            }}></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                      
                      {/* Bottom accent */}
                      <div style={{
                        position: 'absolute',
                        bottom: '0',
                        left: '0',
                        width: '60px',
                        height: '2px',
                        background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                      }}></div>
                    </div>
                  </GridItem>
                ))}
              </GridContainer>
              
              {/* Call to Action */}
              <div style={{
                textAlign: 'center',
                marginTop: '4rem',
                padding: '3rem 2rem',
                background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
                borderRadius: '16px',
                border: '1px solid rgba(255,152,0,0.1)'
              }}>
                <h3 style={{
                  fontSize: '1.6rem', 
                  marginBottom: '1rem', 
                  fontWeight: '400',
                  color: '#333',
                  letterSpacing: '0.5px'
                }}>
                  και πολλά άλλα...
                </h3>
                <p style={{
                  fontSize: '1rem', 
                  marginBottom: '2rem', 
                  color: '#666',
                  fontWeight: '300'
                }}>
                  Επικοινωνήστε μαζί μας για οποιαδήποτε ηλεκτρική ανάγκη
                </p>
                <Button
                  color="warning"
                  size="lg"
                  href="/contact"
                  style={{
                    backgroundColor: '#ff9800',
                    color: 'white',
                    padding: '12px 30px',
                    fontSize: '1rem',
                    fontWeight: '500',
                    borderRadius: '25px',
                    boxShadow: '0 4px 20px rgba(255,152,0,0.3)',
                    textTransform: 'none',
                    letterSpacing: '0.5px'
                  }}
                >
                  Επικοινωνία
                </Button>
              </div>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div className={classes.section} style={{backgroundColor: '#f8f9fa', padding: '6rem 0'}}>
            <div className={classes.container}>
              <GridContainer justify="center">
                <GridItem xs={12} sm={12} md={8}>
                  <h2 style={{
                    color: '#333', 
                    textAlign: 'center', 
                    marginBottom: '1rem', 
                    fontSize: '2.2rem',
                    fontWeight: '300',
                    letterSpacing: '1px'
                  }}>
                    Γιατί να επιλέξετε την Electrobulb;
                  </h2>
                  <h5 style={{
                    textAlign: 'center', 
                    color: '#666', 
                    fontSize: '1.1rem', 
                    marginBottom: '4rem',
                    fontWeight: '300'
                  }}>
                    Αξιοπιστία, ποιότητα και επαγγελματισμός
                  </h5>
                </GridItem>
              </GridContainer>
              <GridContainer>
                <GridItem xs={12} sm={12} md={6}>
                  <div style={{
                    background: 'white',
                    padding: '3rem 2.5rem',
                    borderRadius: '16px',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
                    border: '1px solid rgba(255,152,0,0.1)',
                    margin: '1rem 0',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      width: '100%',
                      height: '4px',
                      background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                    }}></div>
                    <div style={{display: 'flex', alignItems: 'center', marginBottom: '2rem'}}>
                      <Schedule style={{fontSize: '2.5rem', color: '#ff9800', marginRight: '1rem'}} />
                      <h3 style={{
                        color: '#333', 
                        fontSize: '1.4rem', 
                        fontWeight: '500', 
                        margin: 0,
                        letterSpacing: '0.5px'
                      }}>
                        Εξειδίκευση
                      </h3>
                    </div>
                    <p style={{
                      color: '#666', 
                      fontSize: '1rem', 
                      lineHeight: '1.6',
                      fontWeight: '300',
                      margin: 0
                    }}>
                      Για να είστε σίγουροι ότι έχετε την κατάλληλη εξυπηρέτηση.
                    </p>
                  </div>
                </GridItem>
                <GridItem xs={12} sm={12} md={6}>
                  <div style={{
                    background: 'white',
                    padding: '3rem 2.5rem',
                    borderRadius: '16px',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
                    border: '1px solid rgba(255,152,0,0.1)',
                    margin: '1rem 0',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      width: '100%',
                      height: '4px',
                      background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                    }}></div>
                    <div style={{display: 'flex', alignItems: 'center', marginBottom: '2rem'}}>
                      <VerifiedUser style={{fontSize: '2.5rem', color: '#ff9800', marginRight: '1rem'}} />
                      <h3 style={{
                        color: '#333', 
                        fontSize: '1.4rem', 
                        fontWeight: '500', 
                        margin: 0,
                        letterSpacing: '0.5px'
                      }}>
                        Πιστοποιημένοι Τεχνικοί
                      </h3>
                    </div>
                    <p style={{
                      color: '#666', 
                      fontSize: '1rem', 
                      lineHeight: '1.6',
                      fontWeight: '300',
                      margin: 0
                    }}>
                      Που διασφαλίζουν την άρτια εργασία μας κάθε φορά.
                    </p>
                  </div>
                </GridItem>
                <GridItem xs={12} sm={12} md={6}>
                  <div style={{
                    background: 'white',
                    padding: '3rem 2.5rem',
                    borderRadius: '16px',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
                    border: '1px solid rgba(255,152,0,0.1)',
                    margin: '1rem 0',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      width: '100%',
                      height: '4px',
                      background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                    }}></div>
                    <div style={{display: 'flex', alignItems: 'center', marginBottom: '2rem'}}>
                      <Schedule style={{fontSize: '2.5rem', color: '#ff9800', marginRight: '1rem'}} />
                      <h3 style={{
                        color: '#333', 
                        fontSize: '1.4rem', 
                        fontWeight: '500', 
                        margin: 0,
                        letterSpacing: '0.5px'
                      }}>
                        Πολυετής Εμπειρία
                      </h3>
                    </div>
                    <p style={{
                      color: '#666', 
                      fontSize: '1rem', 
                      lineHeight: '1.6',
                      fontWeight: '300',
                      margin: 0
                    }}>
                      Και χιλιάδες ευχαριστημένους πελάτες.
                    </p>
                  </div>
                </GridItem>
                <GridItem xs={12} sm={12} md={6}>
                  <div style={{
                    background: 'white',
                    padding: '3rem 2.5rem',
                    borderRadius: '16px',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
                    border: '1px solid rgba(255,152,0,0.1)',
                    margin: '1rem 0',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      width: '100%',
                      height: '4px',
                      background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                    }}></div>
                    <div style={{display: 'flex', alignItems: 'center', marginBottom: '2rem'}}>
                      <Person style={{fontSize: '2.5rem', color: '#ff9800', marginRight: '1rem'}} />
                      <h3 style={{
                        color: '#333', 
                        fontSize: '1.4rem', 
                        fontWeight: '500', 
                        margin: 0,
                        letterSpacing: '0.5px'
                      }}>
                        Άμεση Εξυπηρέτηση
                      </h3>
                    </div>
                    <p style={{
                      color: '#666', 
                      fontSize: '1rem', 
                      lineHeight: '1.6',
                      fontWeight: '300',
                      margin: 0
                    }}>
                      Σε λίγα λεπτά στην πόρτα σας.
                    </p>
                  </div>
                </GridItem>
              </GridContainer>
            </div>
          </div>

          {/* Testimonials Section */}
          <div className={classes.section} style={{padding: '6rem 0'}}>
            <div className={classes.container}>
              <GridContainer justify="center">
                <GridItem xs={12} sm={12} md={8}>
                  <h2 style={{
                    color: '#333', 
                    textAlign: 'center', 
                    marginBottom: '1rem', 
                    fontSize: '2.2rem',
                    fontWeight: '300',
                    letterSpacing: '1px'
                  }}>
                    Τι Λένε οι Πελάτες μας
                  </h2>
                  <h5 style={{
                    textAlign: 'center', 
                    color: '#666', 
                    fontSize: '1.1rem', 
                    marginBottom: '4rem',
                    fontWeight: '300'
                  }}>
                    Αξιολογήσεις από ικανοποιημένους πελάτες
                  </h5>
                </GridItem>
              </GridContainer>
              <GridContainer>
                {testimonials.map((testimonial, index) => (
                  <GridItem xs={12} sm={12} md={4} key={index}>
                    <Card style={{height: '100%', textAlign: 'center', padding: '2rem', marginBottom: '2rem', boxShadow: '0 8px 30px rgba(0,0,0,0.12)'}}>
                      <CardBody>
                        <div style={{marginBottom: '1.5rem'}}>
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} style={{color: '#ff9800', fontSize: '1.8rem', margin: '0 0.2rem'}} />
                          ))}
                        </div>
                        <p style={{color: '#666', fontStyle: 'italic', marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.6'}}>
                          "{testimonial.text}"
                        </p>
                        <h5 style={{color: '#333', marginBottom: '0.5rem', fontSize: '1.2rem'}}>{testimonial.name}</h5>
                        <p style={{color: '#ff9800', fontSize: '1rem', fontWeight: 'bold'}}>{testimonial.location}</p>
                      </CardBody>
                    </Card>
                  </GridItem>
                ))}
              </GridContainer>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className={classes.section} style={{backgroundColor: '#f8f9fa', padding: '6rem 0'}}>
            <div className={classes.container}>
              <GridContainer justify="center">
                <GridItem xs={12} sm={12} md={8}>
                  <h2 style={{
                    color: '#333', 
                    textAlign: 'center', 
                    marginBottom: '1rem', 
                    fontSize: '2.2rem',
                    fontWeight: '300',
                    letterSpacing: '1px'
                  }}>
                    Επικοινωνία
                  </h2>
                  <h5 style={{
                    textAlign: 'center', 
                    color: '#666', 
                    fontSize: '1.1rem', 
                    marginBottom: '4rem',
                    fontWeight: '300'
                  }}>
                    Είμαστε εδώ για να σας εξυπηρετήσουμε
                  </h5>
                </GridItem>
              </GridContainer>
              <GridContainer>
                <GridItem xs={12} sm={12} md={4}>
                  <div style={{
                    background: 'white',
                    padding: '3rem 2.5rem',
                    borderRadius: '16px',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
                    border: '1px solid rgba(255,152,0,0.1)',
                    margin: '1rem 0',
                    textAlign: 'center',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      width: '100%',
                      height: '4px',
                      background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                    }}></div>
                    <Phone style={{fontSize: '3rem', color: '#ff9800', marginBottom: '1.5rem'}} />
                    <h4 style={{
                      color: '#333', 
                      marginBottom: '1.5rem', 
                      fontSize: '1.3rem',
                      fontWeight: '500',
                      letterSpacing: '0.5px'
                    }}>
                      Τηλέφωνο
                    </h4>
                    <p style={{
                      color: '#666', 
                      fontSize: '1.1rem', 
                      fontWeight: '600', 
                      marginBottom: '0.5rem'
                    }}>
                      6984285085
                    </p>
                    <p style={{
                      color: '#666', 
                      fontSize: '1.1rem', 
                      fontWeight: '600', 
                      marginBottom: '1rem'
                    }}>
                      6983915704
                    </p>
                    <p style={{
                      color: '#ff9800', 
                      fontSize: '1rem', 
                      fontWeight: '500'
                    }}>
                      Ηλεκτρολόγος άμεσα κοντά σας
                    </p>
                  </div>
                </GridItem>
                <GridItem xs={12} sm={12} md={4}>
                  <div style={{
                    background: 'white',
                    padding: '3rem 2.5rem',
                    borderRadius: '16px',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
                    border: '1px solid rgba(255,152,0,0.1)',
                    margin: '1rem 0',
                    textAlign: 'center',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      width: '100%',
                      height: '4px',
                      background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                    }}></div>
                    <Email style={{fontSize: '3rem', color: '#ff9800', marginBottom: '1.5rem'}} />
                    <h4 style={{
                      color: '#333', 
                      marginBottom: '1.5rem', 
                      fontSize: '1.3rem',
                      fontWeight: '500',
                      letterSpacing: '0.5px'
                    }}>
                      Email
                    </h4>
                    <p style={{
                      color: '#666', 
                      fontSize: '1rem', 
                      marginBottom: '0.5rem',
                      fontWeight: '300'
                    }}>
                      info@electrobulb.gr
                    </p>
                    <p style={{
                      color: '#666', 
                      fontSize: '1rem', 
                      marginBottom: '1rem',
                      fontWeight: '300'
                    }}>
                      service@electrobulb.gr
                    </p>
                    <p style={{
                      color: '#ff9800', 
                      fontSize: '1rem', 
                      fontWeight: '500'
                    }}>
                      Γρήγορη Απάντηση
                    </p>
                  </div>
                </GridItem>
                <GridItem xs={12} sm={12} md={4}>
                  <div style={{
                    background: 'white',
                    padding: '3rem 2.5rem',
                    borderRadius: '16px',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
                    border: '1px solid rgba(255,152,0,0.1)',
                    margin: '1rem 0',
                    textAlign: 'center',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      width: '100%',
                      height: '4px',
                      background: 'linear-gradient(90deg, #ff9800, #ff5722)'
                    }}></div>
                    <LocationOn style={{fontSize: '3rem', color: '#ff9800', marginBottom: '1.5rem'}} />
                    <h4 style={{
                      color: '#333', 
                      marginBottom: '1.5rem', 
                      fontSize: '1.3rem',
                      fontWeight: '500',
                      letterSpacing: '0.5px'
                    }}>
                      Διεύθυνση
                    </h4>
                    <p style={{
                      color: '#666', 
                      fontSize: '1rem', 
                      marginBottom: '0.5rem',
                      fontWeight: '300'
                    }}>
                      Αθήνα, Ελλάδα
                    </p>
                    <p style={{
                      color: '#666', 
                      fontSize: '1rem', 
                      marginBottom: '1rem',
                      fontWeight: '300'
                    }}>
                      Εξυπηρέτηση σε όλη την Αττική
                    </p>
                    <p style={{
                      color: '#ff9800', 
                      fontSize: '1rem', 
                      fontWeight: '500'
                    }}>
                      Επίσκεψη στο σπίτι σας
                    </p>
                  </div>
                </GridItem>
              </GridContainer>
            </div>
          </div>

          {/* Call to Action */}
          <div className={classes.section} style={{backgroundColor: '#ff9800', textAlign: 'center', padding: '6rem 0'}}>
            <div className={classes.container}>
              <GridContainer justify="center">
                <GridItem xs={12} sm={12} md={8}>
                  <h2 style={{color: 'white', marginBottom: '1.5rem', fontSize: '3rem'}}>
                    Έτοιμοι να εξυπηρετήσουμε τις ανάγκες σας;
                  </h2>
                  <h4 style={{color: 'white', marginBottom: '3rem', fontSize: '1.3rem'}}>
                    Επικοινωνήστε μαζί μας για δωρεάν εκτίμηση κόστους
                  </h4>
                  <div style={{display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'}}>
                    <Button
                      color="white"
                      size="lg"
                      href="/contact"
                      style={{backgroundColor: 'white', color: '#ff9800', padding: '18px 50px', fontSize: '1.2rem', fontWeight: 'bold'}}
                    >
                      <i className="fas fa-phone" style={{marginRight: '0.8rem'}} />
                      Επικοινωνία
                    </Button>
                    <Button
                      color="white"
                      size="lg"
                      href="tel:6971234567"
                      style={{backgroundColor: 'transparent', color: 'white', border: '3px solid white', padding: '18px 50px', fontSize: '1.2rem', fontWeight: 'bold'}}
                    >
                      <i className="fas fa-phone-alt" style={{marginRight: '0.8rem'}} />
                      Καλέστε Τώρα
                    </Button>
                  </div>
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
