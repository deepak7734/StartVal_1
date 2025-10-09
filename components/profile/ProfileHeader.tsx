"use client";

import { motion } from "framer-motion";
import { MapPin, Edit, Calendar, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface ProfileHeaderProps {
  user: {
    name: string;
    username: string;
    bio: string;
    avatar?: string;
    role: string;
    location: string;
    tags: string[];
    joinedDate: string;
    followers: number;
    following: number;
  };
  onEditProfile?: () => void;
}

export function ProfileHeader({ user, onEditProfile }: ProfileHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative glass-card p-8 md:p-12 mb-8 overflow-hidden"
    >
      {/* Animated background orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl floating-orb" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl floating-orb" style={{ animationDelay: '2s' }} />

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Profile Picture */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur-md opacity-50 animate-pulse" />
            <Avatar className="relative h-32 w-32 border-4 border-cyan-500/30">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-3xl">
                {user.name.split(" ").map(n => n[0]).join("").toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </motion.div>

          {/* Profile Info */}
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-1">{user.name}</h1>
                <p className="text-cyan-400 text-lg">{user.username}</p>
              </div>
              <Button
                onClick={onEditProfile}
                className="btn-glow self-start md:self-auto"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            </div>

            <p className="text-muted-foreground text-lg mb-4 max-w-2xl">
              {user.bio}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {user.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="bg-cyan-500/10 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span>{user.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-cyan-400" />
                <span>Joined {user.joinedDate}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-cyan-400" />
                  <span className="font-semibold text-foreground">{user.followers}</span>
                  <span>Followers</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-foreground">{user.following}</span>
                  <span>Following</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
