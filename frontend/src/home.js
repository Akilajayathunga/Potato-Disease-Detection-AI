import { useState, useEffect } from "react";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import Avatar from "@material-ui/core/Avatar";
import Container from "@material-ui/core/Container";
import React from "react";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { Paper, CardActionArea, CardMedia, Grid, TableContainer, Table, TableBody, TableHead, TableRow, TableCell, Button, CircularProgress, Box, Chip, Fade, Zoom, Grow } from "@material-ui/core";
import cblogo from "./cblogo.PNG";
import image from "./bg.png"; // Your original background image
import { DropzoneArea } from 'material-ui-dropzone';
import { common } from '@material-ui/core/colors';
import Clear from '@material-ui/icons/Clear';
import CloudUpload from '@material-ui/icons/CloudUpload';
import LocalHospital from '@material-ui/icons/LocalHospital';
import VerifiedUser from '@material-ui/icons/VerifiedUser';
import Spa from '@material-ui/icons/Spa';
import Nature from '@material-ui/icons/Nature';
import BugReport from '@material-ui/icons/BugReport';
import Settings from '@material-ui/icons/Settings';
import Flare from '@material-ui/icons/Flare';
import BubbleChart from '@material-ui/icons/BubbleChart';
import Science from '@material-ui/icons/EmojiObjects'; // lightbulb icon

const ColorButton = withStyles((theme) => ({
  root: {
    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '16px',
    padding: '16px 32px',
    borderRadius: '20px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.2)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
    position: 'relative',
    overflow: 'hidden',
    '&:before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: '-100%',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
      transition: 'left 0.6s',
    },
    '&:hover': {
      background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)',
      transform: 'translateY(-2px)',
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.3)',
      '&:before': {
        left: '100%',
      },
    },
  },
}))(Button);

const axios = require("axios").default;

const useStyles = makeStyles((theme) => ({
  grow: {
    flexGrow: 1,
  },
  clearButton: {
    width: "-webkit-fill-available",
    borderRadius: "20px",
    padding: "18px 28px",
    color: "white",
    fontSize: "16px",
    fontWeight: 600,
    background: 'linear-gradient(135deg, rgba(255,0,100,0.8) 0%, rgba(255,100,0,0.8) 100%)',
    border: '1px solid rgba(255,255,255,0.2)',
    backdropFilter: 'blur(10px)',
    '&:hover': {
      background: 'linear-gradient(135deg, rgba(255,0,100,1) 0%, rgba(255,100,0,1) 100%)',
      transform: 'translateY(-2px)',
    },
  },
  root: {
    maxWidth: 900,
    flexGrow: 1,
  },
  media: {
    height: 400,
    borderRadius: '24px',
    objectFit: 'cover',
    boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)',
  },
  paper: {
    padding: theme.spacing(4),
    margin: 'auto',
    maxWidth: 500,
    borderRadius: '30px',
    backdropFilter: 'blur(20px)',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 25px 45px rgba(0,0,0,0.2)',
  },
  gridContainer: {
    justifyContent: "center",
    padding: "5em 2em 0 2em",
  },
  mainContainer: {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url(${image})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    minHeight: "100vh",
    paddingTop: '8px',
    position: 'relative',
    overflow: 'hidden',
    '&:before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'radial-gradient(circle at 20% 50%, rgba(120,119,198,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,119,198,0.2) 0%, transparent 50%)',
      pointerEvents: 'none',
    },
  },
  floatingElements: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  },
  floatingElement: {
    position: 'absolute',
    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
    borderRadius: '50%',
    filter: 'blur(40px)',
    animation: '$float 20s infinite ease-in-out',
  },
  '@keyframes float': {
    '0%, 100%': {
      transform: 'translate(0, 0) rotate(0deg)',
    },
    '33%': {
      transform: 'translate(30px, -50px) rotate(120deg)',
    },
    '66%': {
      transform: 'translate(-20px, 20px) rotate(240deg)',
    },
  },
  imageCard: {
    margin: "auto",
    maxWidth: 850,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    boxShadow: '0 30px 80px rgba(0, 0, 0, 0.4)',
    borderRadius: '32px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(25px)',
    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-10px) scale(1.01)',
      boxShadow: '0 40px 120px rgba(0, 0, 0, 0.5)',
    },
  },
  imageCardEmpty: {
    height: 'auto',
  },
  noImage: {
    margin: "auto",
    width: 400,
    height: "400 !important",
  },
  uploadIcon: {
    fontSize: '80px',
    background: 'linear-gradient(45deg, #00d4ff, #0099ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '20px',
    filter: 'drop-shadow(0 0 20px rgba(0, 212, 255, 0.5))',
  },
  tableContainer: {
    backgroundColor: 'transparent !important',
    boxShadow: 'none !important',
    marginTop: '30px',
  },
  table: {
    backgroundColor: 'transparent !important',
  },
  tableHead: {
    backgroundColor: 'transparent !important',
  },
  tableRow: {
    backgroundColor: 'transparent !important',
    backdropFilter: 'blur(10px)',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.1) !important',
      transform: 'scale(1.02)',
      transition: 'transform 0.3s ease',
    },
  },
  tableCell: {
    fontSize: '22px',
    fontWeight: '700',
    color: 'white !important',
    padding: '20px',
    borderBottom: '2px solid rgba(255, 255, 255, 0.1)',
    textShadow: '0 2px 10px rgba(0,0,0,0.5)',
  },
  tableCell1: {
    fontSize: '16px',
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.7) !important',
    padding: '12px 20px',
    borderBottom: 'none',
    letterSpacing: '1px',
  },
  tableBody: {
    backgroundColor: 'transparent !important',
  },
  text: {
    color: 'white !important',
    textAlign: 'center',
    fontWeight: '500',
    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
  },
  buttonGrid: {
    maxWidth: "450px",
    width: "100%",
    marginTop: '30px',
  },
  detail: {
    backgroundColor: 'transparent',
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 30px',
  },
  appbar: {
    background: 'rgba(0, 0, 0, 0.4)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
    color: 'white',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  },
  loader: {
    color: '#00d4ff !important',
    filter: 'drop-shadow(0 0 10px rgba(0, 212, 255, 0.5))',
    marginBottom: '30px',
  },
  title: {
    fontWeight: '800',
    fontSize: '2rem',
    color: 'white',
    letterSpacing: '2px',
    textShadow: '0 0 30px rgba(0, 212, 255, 0.7)',
    background: 'linear-gradient(45deg, #00d4ff, #ffffff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: '1rem',
    marginTop: '8px',
    letterSpacing: '3px',
    textTransform: 'uppercase',
  },
  content: {
    padding: '60px 40px',
    textAlign: 'center',
  },
  dropzone: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '3px dashed rgba(0, 212, 255, 0.3)',
    borderRadius: '25px',
    padding: '80px 40px',
    cursor: 'pointer',
    transition: 'all 0.4s ease',
    backdropFilter: 'blur(10px)',
    '&:hover': {
      backgroundColor: 'rgba(0, 212, 255, 0.1)',
      borderColor: 'rgba(0, 212, 255, 0.6)',
      boxShadow: 'inset 0 0 50px rgba(0, 212, 255, 0.1)',
    },
  },
  confidenceBar: {
    width: '100%',
    height: '20px',
    borderRadius: '10px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginTop: '15px',
    overflow: 'hidden',
    position: 'relative',
    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)',
  },
  confidenceFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #00d4ff, #ff00cc)',
    borderRadius: '10px',
    transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    '&:after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
      animation: '$shine 2s infinite',
    },
  },
  '@keyframes shine': {
    '0%': { transform: 'translateX(-100%)' },
    '100%': { transform: 'translateX(100%)' },
  },
  confidenceLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '10px',
  },
  confidenceValue: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#00d4ff',
    textShadow: '0 0 10px rgba(0, 212, 255, 0.5)',
  },
  statusChip: {
    margin: '15px',
    fontWeight: '700',
    fontSize: '16px',
    padding: '12px 24px',
    borderRadius: '25px',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  },
  iconContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)',
    marginRight: '20px',
    border: '2px solid rgba(0,212,255,0.3)',
    boxShadow: '0 0 30px rgba(0,212,255,0.3)',
  },
  statsBox: {
    background: 'linear-gradient(135deg, rgba(0,212,255,0.2) 0%, rgba(255,0,204,0.2) 100%)',
    color: 'white',
    padding: '25px',
    borderRadius: '25px',
    marginTop: '30px',
    border: '1px solid rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
  },
  resultGlow: {
    position: 'relative',
    padding: '30px',
    borderRadius: '25px',
    background: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%)',
    border: '1px solid rgba(255,255,255,0.1)',
    '&:before': {
      content: '""',
      position: 'absolute',
      top: -2,
      left: -2,
      right: -2,
      bottom: -2,
      background: 'linear-gradient(45deg, #00d4ff, #ff00cc, #00d4ff)',
      borderRadius: '27px',
      zIndex: -1,
      opacity: 0.3,
      filter: 'blur(10px)',
    },
  },
  neonText: {
    textShadow: '0 0 10px #00d4ff, 0 0 20px #00d4ff, 0 0 30px #00d4ff',
    animation: '$neonPulse 2s infinite',
  },
  '@keyframes neonPulse': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0.7 },
  },
  hologramLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #00d4ff, transparent)',
    animation: '$scan 3s linear infinite',
  },
  '@keyframes scan': {
    '0%': { top: 0 },
    '100%': { top: '100%' },
  },
}));

export const ImageUpload = () => {
  const classes = useStyles();
  const [selectedFile, setSelectedFile] = useState();
  const [preview, setPreview] = useState();
  const [data, setData] = useState();
  const [image, setImage] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  let confidence = 0;

  const sendFile = async () => {
    if (image) {
      let formData = new FormData();
      formData.append("file", selectedFile);
      let res = await axios({
        method: "post",
        url: "http://localhost:8000/predict",
        data: formData,
      });
      if (res.status === 200) {
        setData(res.data);
      }
      setIsloading(false);
    }
  }

  const clearData = () => {
    setData(null);
    setImage(false);
    setSelectedFile(null);
    setPreview(null);
  };

  useEffect(() => {
    if (!selectedFile) {
      setPreview(undefined);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);
  }, [selectedFile]);

  useEffect(() => {
    if (!preview) {
      return;
    }
    setIsloading(true);
    sendFile();
  }, [preview]);

  const onSelectFile = (files) => {
    if (!files || files.length === 0) {
      setSelectedFile(undefined);
      setImage(false);
      setData(undefined);
      return;
    }
    setSelectedFile(files[0]);
    setData(undefined);
    setImage(true);
  };

  if (data) {
    confidence = (parseFloat(data.confidence) * 100).toFixed(2);
  }

  const getDiseaseIcon = (disease) => {
    const iconStyle = { fontSize: 60, filter: 'drop-shadow(0 0 10px currentColor)' };
    switch(disease?.toLowerCase()) {
      case 'healthy': return <Spa style={{ color: '#00ff88', ...iconStyle }} />;
      case 'early blight': return <BugReport style={{ color: '#ffaa00', ...iconStyle }} />;
      case 'late blight': return <LocalHospital style={{ color: '#ff4444', ...iconStyle }} />;
      default: return <Flare style={{ color: '#00d4ff', ...iconStyle }} />;
    }
  };

  return (
    <React.Fragment>
      {/* Floating background elements */}
      <div className={classes.floatingElements}>
        <div className={classes.floatingElement} style={{ width: '300px', height: '300px', top: '10%', left: '10%' }} />
        <div className={classes.floatingElement} style={{ width: '200px', height: '200px', top: '60%', right: '15%' }} />
        <div className={classes.floatingElement} style={{ width: '150px', height: '150px', bottom: '20%', left: '20%' }} />
      </div>

      <AppBar position="fixed" className={classes.appbar}>
        <Toolbar>
          <Box display="flex" alignItems="center">
            <div className={classes.iconContainer}>
              <BubbleChart style={{ color: '#00d4ff', fontSize: 35 }} />
            </div>
            <Box>
              <Typography className={classes.title} variant="h6" noWrap>
                NEURAL SCAN AI
              </Typography>
              <Typography className={classes.subtitle} variant="subtitle2" noWrap>
                POTATO DISEASE DIAGNOSIS SYSTEM
              </Typography>
            </Box>
          </Box>
          <div className={classes.grow} />
          <Box display="flex" alignItems="center">
            <Typography variant="body2" style={{ marginRight: '15px', color: 'rgba(255,255,255,0.7)', letterSpacing: '1px' }}>
              DEVELOPER
            </Typography>
            <Avatar 
              style={{ 
                width: 45, 
                height: 45, 
                border: '2px solid #00d4ff',
                fontWeight: 'bold',
                backgroundColor: 'rgba(0,0,0,0.5)',
                color: '#00d4ff',
                boxShadow: '0 0 20px rgba(0,212,255,0.5)',
              }}
            >
              AJ
            </Avatar>
          </Box>
        </Toolbar>
      </AppBar>
      <Container maxWidth={false} className={classes.mainContainer} disableGutters={true}>
        <Toolbar /> {/* Spacer for fixed appbar */}
        <Grid
          className={classes.gridContainer}
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={4}
        >
          <Grid item xs={12} md={10} lg={8}>
            <Zoom in={true} timeout={800}>
              <Card className={`${classes.imageCard} ${!image ? classes.imageCardEmpty : ''}`}>
                {image && <CardActionArea>
                  <div className={classes.hologramLine} />
                  <CardMedia
                    className={classes.media}
                    image={preview}
                    component="img"
                    title="BIOLOGICAL SCAN IN PROGRESS"
                  />
                </CardActionArea>
                }
                {!image && <CardContent className={classes.content}>
                  <Box className={classes.dropzone}>
                    <CloudUpload className={classes.uploadIcon} />
                    <Typography variant="h3" style={{ 
                      color: 'white', 
                      fontWeight: '800', 
                      marginBottom: '15px',
                      letterSpacing: '2px'
                    }}>
                      UPLOAD SPECIMEN
                    </Typography>
                    <Typography variant="h6" style={{ 
                      color: 'rgba(255,255,255,0.8)', 
                      marginBottom: '40px',
                      letterSpacing: '1px'
                    }}>
                      Drag & Drop Potato Leaf Image for Neural Analysis
                    </Typography>
                    <DropzoneArea
                      acceptedFiles={['image/*']}
                      dropzoneText={""}
                      onChange={onSelectFile}
                      filesLimit={1}
                      showPreviews={false}
                      showPreviewsInDropzone={false}
                      dropzoneClass={classes.dropzoneArea}
                    />
                    <Typography variant="caption" style={{ 
                      color: 'rgba(255,255,255,0.5)', 
                      marginTop: '30px', 
                      display: 'block',
                      letterSpacing: '2px'
                    }}>
                      SUPPORTS: JPG • PNG • JPEG • WEBP
                    </Typography>
                  </Box>
                </CardContent>}
                
                {isLoading && <CardContent className={classes.detail}>
                  <Box position="relative" display="inline-flex">
                    <CircularProgress 
                      size={100} 
                      className={classes.loader}
                      thickness={4}
                    />
                    <Box
                      top={0}
                      left={0}
                      bottom={0}
                      right={0}
                      position="absolute"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Science style={{ color: '#00d4ff', fontSize: 40 }} />
                    </Box>
                  </Box>
                  <Typography variant="h4" style={{ 
                    color: '#00d4ff', 
                    marginTop: '30px', 
                    fontWeight: '700',
                    textShadow: '0 0 20px rgba(0,212,255,0.5)'
                  }}>
                    ANALYZING SPECIMEN
                  </Typography>
                  <Typography variant="h6" style={{ 
                    color: 'rgba(255,255,255,0.7)', 
                    marginTop: '15px',
                    letterSpacing: '1px'
                  }}>
                    Neural Network Processing in Progress...
                  </Typography>
                </CardContent>}
                
                {data && <Grow in={true} timeout={1000}>
                  <CardContent className={classes.detail}>
                    <Box className={classes.resultGlow}>
                      <Box display="flex" alignItems="center" justifyContent="center" mb={4}>
                        {getDiseaseIcon(data.class)}
                        <Typography variant="h2" style={{ 
                          color: 'white', 
                          fontWeight: '900',
                          marginLeft: '25px',
                          letterSpacing: '1px',
                          background: 'linear-gradient(45deg, #00d4ff, #ffffff)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}>
                          {data.class.toUpperCase()}
                        </Typography>
                      </Box>
                      
                      <Chip 
                        icon={data.class === 'Healthy' ? <VerifiedUser /> : <LocalHospital />}
                        label={data.class === 'Healthy' ? '✓ BIOLOGICAL INTEGRITY CONFIRMED' : '⚠️ PATHOGEN DETECTED'} 
                        className={classes.statusChip}
                        style={{ 
                          backgroundColor: data.class === 'Healthy' ? 'rgba(0,255,136,0.2)' : 'rgba(255,68,68,0.2)',
                          color: data.class === 'Healthy' ? '#00ff88' : '#ff4444',
                          border: data.class === 'Healthy' ? '1px solid rgba(0,255,136,0.3)' : '1px solid rgba(255,68,68,0.3)',
                        }}
                      />
                    </Box>
                    
                    <TableContainer className={classes.tableContainer}>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell className={classes.tableCell1}>NEURAL CONFIDENCE SCORE</TableCell>
                            <TableCell align="right" className={classes.tableCell1}>
                              <span className={classes.neonText}>{confidence}%</span>
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          <TableRow>
                            <TableCell colSpan={2}>
                              <div className={classes.confidenceBar}>
                                <div 
                                  className={classes.confidenceFill} 
                                  style={{ width: `${confidence}%` }}
                                />
                              </div>
                              <div className={classes.confidenceLabel}>
                                <Typography variant="caption" style={{ color: 'rgba(255,255,255,0.5)' }}>LOW CERTAINTY</Typography>
                                <Typography variant="caption" style={{ color: 'rgba(255,255,255,0.5)' }}>HIGH CERTAINTY</Typography>
                              </div>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </TableContainer>
                    
                    {data.class !== 'Healthy' && (
                      <Box className={classes.statsBox}>
                        <Typography variant="h6" style={{ fontWeight: '700', opacity: 0.9, display: 'flex', alignItems: 'center' }}>
                          <Science style={{ marginRight: '15px' }} />
                          IMMEDIATE ACTION REQUIRED
                        </Typography>
                        <Typography variant="body1" style={{ marginTop: '15px', opacity: 0.8 }}>
                          • Isolate affected plants immediately<br/>
                          • Consult agricultural specialist<br/>
                          • Apply recommended fungicides<br/>
                          • Monitor surrounding crops
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Grow>}
              </Card>
            </Zoom>
            
            {data && (
              <Fade in={true} timeout={1500}>
                <Grid item className={classes.buttonGrid}>
                  <ColorButton 
                    variant="contained" 
                    className={classes.clearButton} 
                    component="span" 
                    size="large" 
                    onClick={clearData} 
                    startIcon={<Clear fontSize="large" />}
                    fullWidth
                  >
                    INITIATE NEW SCAN
                  </ColorButton>
                </Grid>
              </Fade>
            )}
          </Grid>
        </Grid>
      </Container>
    </React.Fragment>
  );
};