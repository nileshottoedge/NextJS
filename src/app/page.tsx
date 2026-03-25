import Image from "next/image"

export default function Home() {
  console.log("what type of component i am")
  return (
    <>    
     <h1 className="text-3xl font-bold underline">
      Hello world!
      <Image src="/file.svg" alt="Profile" width={100} height={100} />
    </h1>
    </>

  );
}
