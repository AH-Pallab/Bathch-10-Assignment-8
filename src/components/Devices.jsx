import { useLoaderData, useParams } from "react-router-dom";
import Device from "./Device";
import { useEffect, useState } from "react";

const Devices = () => {
  const data = useLoaderData();
  const params = useParams();
  const [devices, setDevices] = useState([]);
  useEffect(() => {
    if (params.categories) {
      const newData = data.filter(
        (device) => device.category === params.categories
      );
      setDevices(newData);
    } else {
      setDevices(data);
    }
  }, [data, params]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {devices.map((device) => (
        <Device key={device.product_id} device={device}></Device>
      ))}
    </div>
  );
};

export default Devices;
