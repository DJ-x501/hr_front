import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Mail, Lock } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted p-4">
      {/* I changed `w-xl` to `w-full max-w-4xl` because `w-xl` isn't standard Tailwind. This makes it fully responsive! */}
      <div className="grid w-full max-w-4xl md:grid-cols-2 p-2 rounded-2xl bg-background border-border border-2 shadow-sm min-h-[500px]">
        
        {/* Left Side: Form */}
        <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
            <p className="text-sm font-medium text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>

          <form className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              
              <InputGroup>
                <InputGroupAddon>
                  <Mail />
                </InputGroupAddon>
                <InputGroupInput id="email" type="email" placeholder="m@example.com" required />
              </InputGroup>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              
              <InputGroup>
                <InputGroupAddon>
                  <Lock />
                </InputGroupAddon>
                <InputGroupInput id="password" type="password" placeholder="••••••••" required />
              </InputGroup>
              <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline text-right mt-1">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </div>

        {/* Right Side: Image Placeholder */}
        <div className="relative hidden md:block rounded-xl overflow-hidden bg-muted border border-border">
          <Image 
            src="/background.jpg" 
            alt="Login Cover" 
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover opacity-80 dark:grayscale"
            priority
          />
        </div>
      </div>
    </div>
  );
}
