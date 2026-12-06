import React from "react";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import Newsletter from "../components/Newsletter";

function About() {
  return (
    <div>
      <div className="text-2x1 text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis rerum
            aspernatur enim iure incidunt, sint molestias iusto beatae omnis
            iste voluptate debitis suscipit fugit vitae adipisci facilis saepe
            illum consectetur cum. Suscipit, deserunt mollitia? Tenetur
            molestiae nesciunt officiis perspiciatis, quibusdam nemo dignissimos
            ipsam, cupiditate optio, nulla a saepe provident necessitatibus?
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum
            incidunt fuga eius pariatur reprehenderit sint, natus alias fugiat
            temporibus asperiores. Consequatur id aut repellendus consequuntur
            qui, saepe eos, obcaecati hic atque quas magni est. Ipsum ad a
            tempore consequuntur, cum animi magni, magnam molestias minus, vero
            provident rem qui debitis!
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore
            ducimus consectetur exercitationem praesentium totam itaque
            distinctio accusamus, perspiciatis iusto natus voluptatem eos,
            incidunt dolore similique. Veniam facilis sed nulla in, molestias
            reiciendis non placeat, maiores minus, neque facere perferendis
            exercitationem dolore similique magnam id? Earum numquam non
            deleniti facilis sunt?
          </p>
        </div>
      </div>

      <div className=" text-x1 py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="flex flex-col border border-gray-400 bg-gray-200 px-10 md:px-16 py-8 sm:py-20 flex">
          <b className="mb-2">Quality Assurance: </b>
          <p className="text-gray-600">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores
            corporis laudantium quae hic officia adipisci, nisi eaque facere
            similique praesentium.
          </p>
        </div>
        <div className="flex flex-col border border-gray-400 bg-gray-200 px-10 md:px-16 py-8 sm:py-20 flex">
          <b className="mb-2">Convenience: </b>
          <p className="text-gray-600">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores
            corporis laudantium quae hic officia adipisci, nisi eaque facere
            similique praesentium.
          </p>
        </div>
        <div className="border border-gray-400 bg-gray-200 px-10 md:px-16 py-8 sm:py-20 flex">
          <b className="mb-2">Exceptional Customer Service: </b>
          <p className="text-gray-600">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores
            corporis laudantium quae hic officia adipisci, nisi eaque facere
            similique praesentium.
          </p>
        </div>
      </div>
      <Newsletter />
    </div>
  );
}

export default About;
