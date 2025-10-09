"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Menu, 
  X, 
  User, 
  Settings, 
  LogOut,
  Home,
  BarChart3,
  Lightbulb,
  Search,
  Plus,
  User2,
  HeadphonesIcon,
  Sparkles,
  Users
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useAuthStore } from "@/lib/store";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Community", href: "/community", icon: Users },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Features", href: "#features", icon: Lightbulb },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await apiClient.logout();
      logout();
      setIsOpen(false);
      toast.success("Logged out successfully");
      router.push("/");
    } catch (error) {
      // Even if logout fails, clear local state
      logout();
      setIsOpen(false);
      router.push("/");
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? "glass-card border-b border-white/10" : "bg-transparent"
    }`}>
      <nav className="container mx-auto px-4 lg:px-6 h-20">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              className="text-2xl font-bold text-gradient flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Sparkles className="h-6 w-6 text-cyan-400" />
              StartVal
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-cyan-400 ${
                    isActive ? "text-cyan-400" : "text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </a>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Button className="btn-glow" size="sm" asChild>
                  <Link href="/dashboard">Dashboard</Link>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-10 w-10 border-2 border-cyan-500/50">
                        <AvatarImage src={user?.avatar} alt={user?.name} />
                        <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                          {user?.name?.split(" ").map(n => n[0]).join("").toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 glass-card border-white/10" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user?.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {user?.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-white/10" />
                    <DropdownMenuItem asChild>
                      <Link href="/profile">
                        <User2 className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/support">
                        <HeadphonesIcon className="mr-2 h-4 w-4" />
                        <span>Support</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-white/10" />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="sm" className="hover:text-cyan-400" asChild>
                  <Link href="/login">Sign In</Link>
                </Button>
                <Button size="sm" className="btn-glow" asChild>
                  <Link href="/login">Get Started</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-white/10">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] glass-card border-white/10">
                <div className="flex flex-col space-y-6 py-4">
                  {/* Mobile Logo */}
                  <div className="flex items-center justify-between">
                    <Link href="/" className="text-2xl font-bold text-gradient flex items-center gap-2">
                      <Sparkles className="h-6 w-6 text-cyan-400" />
                      StartVal
                    </Link>
                  </div>

                  {/* Mobile Navigation */}
                  <div className="flex flex-col space-y-2">
                    {navigation.map((item) => {
                      const Icon = item.icon;
                      const isActive = pathname === item.href;
                      
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors hover:bg-white/10 ${
                            isActive ? "bg-cyan-500/20 text-cyan-400" : "text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                          <span>{item.name}</span>
                        </a>
                      );
                    })}
                  </div>

                  {/* Mobile Actions */}
                  <div className="flex flex-col space-y-3 pt-4 border-t border-white/10">
                    {isAuthenticated ? (
                      <>
                        <Button className="btn-glow w-full" asChild>
                          <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                            Dashboard
                          </Link>
                        </Button>
                        
                        <div className="flex items-center space-x-3 px-4 py-3 glass-card">
                          <Avatar className="h-10 w-10 border-2 border-cyan-500/50">
                            <AvatarImage src={user?.avatar} alt={user?.name} />
                            <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                              {user?.name?.split(" ").map(n => n[0]).join("").toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <p className="text-sm font-medium">{user?.name}</p>
                            <p className="text-xs text-muted-foreground">{user?.email}</p>
                          </div>
                        </div>
                        
                        <Button variant="ghost" size="sm" className="justify-start hover:bg-white/10" asChild>
                          <Link href="/profile" onClick={() => setIsOpen(false)}>
                            <User2 className="h-4 w-4 mr-2" />
                            Profile
                          </Link>
                        </Button>
                        
                        <Button variant="ghost" size="sm" className="justify-start hover:bg-white/10" asChild>
                          <Link href="/support" onClick={() => setIsOpen(false)}>
                            <HeadphonesIcon className="h-4 w-4 mr-2" />
                            Support
                          </Link>
                        </Button>
                        
                        <Button variant="ghost" size="sm" className="justify-start hover:bg-white/10 text-red-400" onClick={handleLogout}>
                          <LogOut className="h-4 w-4 mr-2" />
                          Log out
                        </Button>
                      </>
                    ) : (
                      <div className="flex flex-col space-y-3">
                        <Button variant="ghost" size="sm" className="hover:bg-white/10" asChild>
                          <Link href="/login" onClick={() => setIsOpen(false)}>
                            Sign In
                          </Link>
                        </Button>
                        <Button size="sm" className="btn-glow" asChild>
                          <Link href="/login" onClick={() => setIsOpen(false)}>
                            Get Started
                          </Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}