import { IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Perfil</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <p></p>
        <IonTitle>Mi Perfil</IonTitle>
        <IonList>
          <IonItem><b>Nombre: </b> Sebastián Yáñez</IonItem>
          <IonItem><b>Grupo: </b> 6C</IonItem>
          <IonItem><b>Materia: </b>  Desorrollo de Aplicaciones Móviles Multiplataforma</IonItem>
          <IonItem><b>Correo: </b>  23012@poortalcedi.edu.mx</IonItem>
          <IonItem><b>Descripción: </b>  LOLAZO</IonItem>
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Home;
