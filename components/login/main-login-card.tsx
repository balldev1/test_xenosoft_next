"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import axios from "axios";

export const MainLoginCard = () => {
  const API_URL = process.env.NEXT_PUBLIC_APP_API || "";

  const router = useRouter();

  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registerUsername, setRegisterUsername] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        `${API_URL}/api/auth/login`,
        {
          username: loginUsername,
          password: loginPassword,
        },
        {
          withCredentials: true,
        }
      );
      console.log(response);
      if (response.status === 201) {
        router.push("/");
      } else {
        alert("Login failed");
      }
    } catch (error: any) {
      alert(`Login error: ${error.response?.data?.message}`);
    }
  };

  const handleRegister = async () => {
    try {
      const response = await axios.post(`${API_URL}/api/auth/register`, {
        username: registerUsername,
        password: registerPassword,
      });

      if (response.status === 201) {
        alert("Register success");
      } else {
        alert("Register failed");
      }
    } catch (error: any) {
      alert(`Register error: ${error.response?.data?.message}`);
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-zinc-800">
      <Tabs
        defaultValue="login"
        className="w-[500px] bg-white p-10 px-5 rounded-md shadow-md shadow-gray-400"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="register">Register</TabsTrigger>
        </TabsList>

        <TabsContent value="login">
          <div className="space-y-4 mt-4">
            <CardTitle>Username</CardTitle>
            <Input
              placeholder="Username"
              value={loginUsername}
              onChange={(e) => setLoginUsername(e.target.value)}
            />
            <CardTitle>Password</CardTitle>
            <Input
              placeholder="Password"
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />
            <Button onClick={handleLogin} className="w-full">
              Login
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="register">
          <div className="space-y-4 mt-4">
            <CardTitle>Username</CardTitle>
            <Input
              placeholder="Username"
              value={registerUsername}
              onChange={(e) => setRegisterUsername(e.target.value)}
            />
            <CardTitle>Password</CardTitle>
            <Input
              placeholder="Password"
              type="password"
              value={registerPassword}
              onChange={(e) => setRegisterPassword(e.target.value)}
            />
            <Button onClick={handleRegister} className="w-full">
              Register
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
