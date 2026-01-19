import { Map, MapControls } from "./ui/map";


function MapView() {
  return (
    <div className="bg-black shadow rounded-xl border border-gray-200">
      <Map center={[-74.006, 40.7128]} zoom={11}>
        <MapControls />
      </Map>
    </div>
  );
}

export default MapView