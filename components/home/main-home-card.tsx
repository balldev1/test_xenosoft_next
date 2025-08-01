"use client";

import axios from "axios";
import Cookies from "js-cookie";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateCard } from "./create-card";
import { SearchCard } from "./search-card";

export const MainHomeCard = () => {
  const API_URL = process.env.NEXT_PUBLIC_APP_API || "";
  const queryClient = useQueryClient();

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return axios.post(
        `${API_URL}/api/auth/logout`,
        {},
        { withCredentials: true }
      );
    },
    onSuccess: () => {
      // หลัง logout สำเร็จ ลบ cookie ฝั่ง client ด้วย js-cookie
      Cookies.remove("jwt");
      // เคลียร์สถานะหรือรีเฟรชข้อมูล ถ้าต้องการ
      // เช่น รีเฟรช list หรือ redirect ไปหน้า login
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
      alert("Logged out successfully");
      window.location.href = "/login";
    },
    onError: (error) => {
      alert("Logout failed");
    },
  });

  return (
    <div className=" bg-white min-h-screen text-black ">
      <div className="flex justify-between items-center p-4 px-8 shadow  ">
        <h1 className="text-2xl font-bold text-black">Quotes</h1>
        <button
          onClick={() => logoutMutation.mutate()}
          className="bg-zinc-950 px-4 py-2 rounded hover:opacity-80 text-white ml-auto"
        >
          Logout
        </button>
      </div>

      {/* Create */}
      <CreateCard />
      {/* Search */}
      <SearchCard />
    </div>
  );
};
