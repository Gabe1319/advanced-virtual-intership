"use client";

import React from "react";
import { FaPlay } from "react-icons/fa";

function ForYou() {
  const [data, setData] = React.useState<any>([]);

  const fetchData = async () => {
    await fetch(
      `https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected`,
    )
      .then((response) => response.json())
      .then((data) => setData(data));
  };
  React.useEffect(() => {
    fetchData();
  }, []);
  console.log({ data });

  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <div className="text-2xl font-bold text-brand-500 mb-4 ">
        <h2>Selected just for you</h2>
        {data.length > 0 &&
          data.map((book: any) => (
            <div
              className="flex justify-between gap-2 w-full bg-brand-800 rounded-sm"
              key={book.id}
            >
              <p className=" text-brand-500 w-4/10">{book.subTitle}</p>
              <div className="w-1 bg-black/20"></div>
              <div className="flex">
                <figure className="  w-35 h-35 min-w-35">
                  <img src={book.imageLink} alt={book.title} />
                </figure>
                <p>{book.description}</p>
              <div>
                <div className="font-bold text-brand-500 mb-2">{book.title}</div>
                <div className= "text-sm text-brand-900 mb-4">{book.author}</div>
                <button className="w-10 h-10 rounded-full bg-brand-700">
  <FaPlay />
</button>
<div className="text-sm font-medium text-brand-500">{book.duration}</div>
                <div></div>
              </div>
              </div>
            </div>
          ))}
      </div>
      <audio></audio>
      <a>
        <div> </div>
      </a>
    </div>
  );
}

export default ForYou;
