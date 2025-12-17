"use client"
import { useEffect, useState } from "react";

export default function Home() {

  const [count, setCount] = useState(0);

  useEffect(() => {
    const eventResource = new EventSource("http://localhost:4000/events")
    eventResource.onmessage = (event) => {
      setCount(Number(event.data));
    }

    return () => {
      eventResource.close();
    }
  }, [])


  return (
    <div>
        Active users: {count}
    </div>
  );
}
