"use client";

import { motion } from "framer-motion";
import { Mail, Lock, Bell, Eye, EyeOff, LogOut, Save } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

interface AccountSettingsProps {
  onLogout?: () => void;
  onSave?: (settings: any) => void;
}

export function AccountSettings({ onLogout, onSave }: AccountSettingsProps) {
  const [email, setEmail] = useState("user@example.com");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    communityUpdates: true,
    mentorshipRequests: true,
    weeklyDigest: false
  });

  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showIdeas: true,
    showActivity: false
  });

  const handleSave = () => {
    onSave?.({ email, notifications, privacy });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold mb-1">Account Settings</h2>
        <p className="text-muted-foreground">Manage your account preferences and security</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Account Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Mail className="h-5 w-5 text-cyan-400" />
                  <h3 className="text-lg font-semibold">Account Information</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-glass"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Password */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Lock className="h-5 w-5 text-cyan-400" />
                  <h3 className="text-lg font-semibold">Change Password</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="current-password" className="text-sm font-medium mb-2 block">
                      Current Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="current-password"
                        type={showPassword ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="input-glass pr-10"
                        placeholder="Enter current password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="new-password" className="text-sm font-medium mb-2 block">
                      New Password
                    </Label>
                    <Input
                      id="new-password"
                      type={showPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="input-glass"
                      placeholder="Enter new password"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Bell className="h-5 w-5 text-cyan-400" />
                  <h3 className="text-lg font-semibold">Notification Preferences</h3>
                </div>

                <div className="space-y-4">
                  {Object.entries(notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-2">
                      <Label htmlFor={key} className="text-sm cursor-pointer">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </Label>
                      <Switch
                        id={key}
                        checked={value}
                        onCheckedChange={(checked) => 
                          setNotifications(prev => ({ ...prev, [key]: checked }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Privacy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Eye className="h-5 w-5 text-cyan-400" />
                  <h3 className="text-lg font-semibold">Privacy Settings</h3>
                </div>

                <div className="space-y-4">
                  {Object.entries(privacy).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-2">
                      <Label htmlFor={key} className="text-sm cursor-pointer">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </Label>
                      <Switch
                        id={key}
                        checked={value}
                        onCheckedChange={(checked) => 
                          setPrivacy(prev => ({ ...prev, [key]: checked }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button onClick={handleSave} className="btn-glow flex-1">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
            <Button onClick={onLogout} variant="outline" className="glass-card-hover text-red-400 hover:text-red-300">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="sticky top-24"
          >
            <Card className="glass-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Profile Preview</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Visibility</p>
                    <p className="font-medium">
                      {privacy.publicProfile ? "Public Profile" : "Private Profile"}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Ideas</p>
                    <p className="font-medium">
                      {privacy.showIdeas ? "Visible to everyone" : "Hidden"}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Activity</p>
                    <p className="font-medium">
                      {privacy.showActivity ? "Public" : "Private"}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-muted-foreground mb-1">Notifications</p>
                    <p className="font-medium">
                      {Object.values(notifications).filter(Boolean).length} enabled
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
