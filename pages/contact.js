import React, { useState } from "react";
// nodejs library that concatenates classes
import classNames from "classnames";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";

// @material-ui/icons
import Phone from "@material-ui/icons/Phone";
import Email from "@material-ui/icons/Email";
import LocationOn from "@material-ui/icons/LocationOn";
import AccessTime from "@material-ui/icons/AccessTime";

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
import CustomInput from "/components/CustomInput/CustomInput.js";

import styles from "/styles/jss/nextjs-material-kit/pages/landingPage.js";

const dashboardRoutes = [
  { path: "/landing", name: "Αρχική" },
  { path: "/services", name: "Υπηρεσίες" },
  { path: "/about", name: "Σχετικά" },
  { path: "/contact", name: "Επικοινωνία" }
];

const useStyles = makeStyles(styles);

export default function ContactPage(props) {
  const classes = useStyles();
  const { ...rest } = props;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    alert('Ευχαριστούμε για το μήνυμά σας! Θα επικοινωνήσουμε μαζί σας σύντομα.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: <Phone style={{fontSize: '2rem', color: '#ff9800'}} />,
      title: "Τηλέφωνα",
      details: [
        "6984285085",
        "6983915704",
        "Ηλεκτρολόγος άμεσα κοντά σας"
      ]
    },
    {
      icon: <Email style={{fontSize: '2rem', color: '#ff9800'}} />,
      title: "Email",
      details: [
        "info@electrobulb.gr",
        "service@electrobulb.gr",
        "emergency@electrobulb.gr"
      ]
    },
    {
      icon: <LocationOn style={{fontSize: '2rem', color: '#ff9800'}} />,
      title: "Διεύθυνση",
      details: [
        "Αθήνα, Ελλάδα",
        "Εξυπηρέτηση σε όλη την Αττική",
        "Επίσκεψη στο σπίτι/επιχείρησή σας"
      ]
    },
    {
      icon: <AccessTime style={{fontSize: '2rem', color: '#ff9800'}} />,
      title: "Ώρες Λειτουργίας",
      details: [
        "Δευτέρα - Παρασκευή: 08:00 - 18:00",
        "Σάββατο: 09:00 - 15:00",
        "Κυριακή: Έκτακτες επισκέψεις"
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
      <Parallax filter responsive image="/img/bg7.jpg">
        <div className={classes.container}>
          <GridContainer>
            <GridItem xs={12} sm={12} md={6}>
              <h1 className={classes.title}>Επικοινωνία</h1>
              <h4>
                Είμαστε εδώ για να σας εξυπηρετήσουμε. Επικοινωνήστε μαζί μας 
                για οποιαδήποτε ηλεκτρική ανάγκη έχετε.
              </h4>
            </GridItem>
          </GridContainer>
        </div>
      </Parallax>
      <div className={classNames(classes.main, classes.mainRaised)}>
        <div className={classes.container}>
          {/* Contact Information */}
          <div className={classes.section}>
            <GridContainer justify="center">
              <GridItem xs={12} sm={12} md={8}>
                <h2 className={classes.title} style={{color: '#333', textAlign: 'center'}}>
                  Πληροφορίες Επικοινωνίας
                </h2>
                <h5 className={classes.description} style={{textAlign: 'center', color: '#666'}}>
                  Πολλοί τρόποι να μας βρείτε
                </h5>
              </GridItem>
            </GridContainer>
            <div>
              <GridContainer>
                {contactInfo.map((info, index) => (
                  <GridItem xs={12} sm={12} md={6} key={index}>
                    <Card style={{height: '100%', marginBottom: '2rem'}}>
                      <CardBody style={{textAlign: 'center', padding: '2rem'}}>
                        {info.icon}
                        <h4 style={{color: '#333', marginTop: '1rem', marginBottom: '1rem'}}>
                          {info.title}
                        </h4>
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} style={{color: '#666', marginBottom: '0.5rem'}}>
                            {detail}
                          </p>
                        ))}
                      </CardBody>
                    </Card>
                  </GridItem>
                ))}
              </GridContainer>
            </div>
          </div>

          {/* Contact Form */}
          <div className={classes.section} style={{backgroundColor: '#f5f5f5'}}>
            <GridContainer justify="center">
              <GridItem xs={12} sm={12} md={8}>
                <h2 className={classes.title} style={{color: '#333', textAlign: 'center'}}>
                  Στείλτε μας μήνυμα
                </h2>
                <h5 className={classes.description} style={{textAlign: 'center', color: '#666'}}>
                  Συμπληρώστε τη φόρμα και θα επικοινωνήσουμε μαζί σας σύντομα
                </h5>
              </GridItem>
            </GridContainer>
            <div>
              <GridContainer justify="center">
                <GridItem xs={12} sm={12} md={8}>
                  <Card>
                    <CardHeader color="warning" style={{backgroundColor: '#ff9800'}}>
                      <h4 style={{color: 'white', margin: 0}}>Φόρμα Επικοινωνίας</h4>
                    </CardHeader>
                    <CardBody>
                      <form onSubmit={handleSubmit}>
                        <GridContainer>
                          <GridItem xs={12} sm={12} md={6}>
                            <CustomInput
                              labelText="Όνομα *"
                              id="name"
                              formControlProps={{
                                fullWidth: true
                              }}
                              inputProps={{
                                name: "name",
                                value: formData.name,
                                onChange: handleInputChange,
                                required: true
                              }}
                            />
                          </GridItem>
                          <GridItem xs={12} sm={12} md={6}>
                            <CustomInput
                              labelText="Email *"
                              id="email"
                              formControlProps={{
                                fullWidth: true
                              }}
                              inputProps={{
                                name: "email",
                                type: "email",
                                value: formData.email,
                                onChange: handleInputChange,
                                required: true
                              }}
                            />
                          </GridItem>
                          <GridItem xs={12} sm={12} md={6}>
                            <CustomInput
                              labelText="Τηλέφωνο"
                              id="phone"
                              formControlProps={{
                                fullWidth: true
                              }}
                              inputProps={{
                                name: "phone",
                                value: formData.phone,
                                onChange: handleInputChange
                              }}
                            />
                          </GridItem>
                          <GridItem xs={12} sm={12} md={6}>
                            <CustomInput
                              labelText="Υπηρεσία που ενδιαφέρεστε"
                              id="service"
                              formControlProps={{
                                fullWidth: true
                              }}
                              inputProps={{
                                name: "service",
                                value: formData.service,
                                onChange: handleInputChange
                              }}
                            />
                          </GridItem>
                          <GridItem xs={12} sm={12} md={12}>
                            <CustomInput
                              labelText="Μήνυμα *"
                              id="message"
                              formControlProps={{
                                fullWidth: true
                              }}
                              inputProps={{
                                name: "message",
                                multiline: true,
                                rows: 5,
                                value: formData.message,
                                onChange: handleInputChange,
                                required: true
                              }}
                            />
                          </GridItem>
                          <GridItem xs={12} sm={12} md={12} style={{textAlign: 'center', marginTop: '2rem'}}>
                            <Button
                              color="warning"
                              size="lg"
                              type="submit"
                              style={{backgroundColor: '#ff9800', color: 'white'}}
                            >
                              <i className="fas fa-paper-plane" />
                              Αποστολή Μηνύματος
                            </Button>
                          </GridItem>
                        </GridContainer>
                      </form>
                    </CardBody>
                  </Card>
                </GridItem>
              </GridContainer>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className={classes.section} style={{backgroundColor: '#ff9800', textAlign: 'center'}}>
            <GridContainer justify="center">
              <GridItem xs={12} sm={12} md={8}>
                <h2 style={{color: 'white', marginBottom: '1rem'}}>
                  Έκτακτη Ανάγκη;
                </h2>
                <h4 style={{color: 'white', marginBottom: '2rem'}}>
                  Καλέστε μας άμεσα για επείγοντα ηλεκτρικά προβλήματα
                </h4>
                <div style={{display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'}}>
                  <Button
                    color="white"
                    size="lg"
                    href="tel:6984285085"
                    style={{backgroundColor: 'white', color: '#ff9800'}}
                  >
                    <i className="fas fa-phone" />
                    6984285085
                  </Button>
                  <Button
                    color="white"
                    size="lg"
                    href="tel:6983915704"
                    style={{backgroundColor: 'white', color: '#ff9800'}}
                  >
                    <i className="fas fa-phone" />
                    6983915704
                  </Button>
                </div>
              </GridItem>
            </GridContainer>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
