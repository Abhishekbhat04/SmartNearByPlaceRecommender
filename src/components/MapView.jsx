import { GoogleMap, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "420px",
  borderRadius: "20px",
};

function MapView({ location }) {
  if (!location) return null;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={location}
      zoom={13}
    >
      <Marker position={location} />
    </GoogleMap>
  );
}

export default MapView;
