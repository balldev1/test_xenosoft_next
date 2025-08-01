"use client";

import { useState } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const CreateCard = () => {
  const API_URL = process.env.NEXT_PUBLIC_APP_API || "";
  const queryClient = useQueryClient();

  // UI States
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  const createMutation = useMutation({
    mutationFn: async () => {
      await axios.post(
        `${API_URL}/api/quotes`,
        { text, author },
        { withCredentials: true }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
      setText("");
      setAuthor("");
    },
    onSettled: () => setLoading(false),
  });

  return (
    <>
      {/* Create */}
      <div className=" flex flex-col gap-5 p-5 ">
        <div className="flex gap-5 items-end">
          <div className="w-full">
            <label className="text-sm ">Quote</label>
            <input
              placeholder="Quote"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="block p-2 shadow shadow-zinc-400  rounded text-black w-full"
            />
          </div>
          <div className="w-full">
            <label className="text-sm ">Author</label>
            <input
              placeholder="Author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="block  p-2 shadow shadow-zinc-400  rounded text-black w-full"
            />
          </div>
          <button
            onClick={() => {
              setLoading(true);
              createMutation.mutate();
            }}
            disabled={loading || !text || !author}
            className="bg-zinc-950 h-10 cursor-pointer w-96 rounded hover:opacity-90 disabled:opacity-50 text-white"
          >
            {loading ? "Adding..." : "Add Quote"}
          </button>
        </div>
      </div>
    </>
  );
};
