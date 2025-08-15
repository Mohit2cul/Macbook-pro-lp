import { Canvas } from "@react-three/fiber";
import React from "react";
import "./style.css";
import { Environment, OrbitControls, ScrollControls } from "@react-three/drei";
import MacContainer from "./MacContainer";

const App = () => {
  return (
    <div className="w-full h-screen">
      <div className="navbar line flex gap-16 absolute top-4 left-1/2 -translate-x-1/2">
        {['iphone', 'ipad', 'services', 'ios', 'mac', 'products'].map(e => <a href="" className="text-white font-[500] text-lg capitalize">{e}</a>)}
      </div>
      <div className="absolute flex flex-col items-center text-white top-16 left-1/2 -translate-x-1/2">
        <h3 className="masked text-7xl tracking-tighter font-[600]">
          macbook pro.
        </h3>
        <h5>Oh so pro!</h5>
        <p className="text-center w-[50%]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente sed
          architecto alias labore.
        </p>
      </div>
      <Canvas camera={{ fov: 12, position: [0, -10, 220] }}>
        {/* <OrbitControls /> */}
        <Environment
          files={[
            "https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/4k/studio_small_09_4k.exr",
          ]}
        />
        <ScrollControls>
          <MacContainer />
        </ScrollControls>
      </Canvas>
    </div>
  );
};

export default App;
