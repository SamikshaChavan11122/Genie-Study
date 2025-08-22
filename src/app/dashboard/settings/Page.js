"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Switch } from "../../../components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../components/ui/tabs";

export default function SettingsPage() {
  // State for the profile form
  const [name, setName] = useState("Priya Sharma");
  const [goal, setGoal] = useState("Full Stack Developer");

  const handleProfileSave = (e) => {
    e.preventDefault();
    console.log("Profile Saved:", { name, goal });
    // In a real application, you would call an API to save this data
    alert("Profile saved successfully!"); // Using alert as a placeholder for user feedback
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-400">
          Manage your account settings and preferences.
        </p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-gray-800">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card className="bg-gray-800 border-gray-700">
            <form onSubmit={handleProfileSave}>
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>
                  Update your personal information.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue="priya.sharma@example.com"
                      className="bg-gray-700 border-gray-600"
                      disabled
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="goal">Career Goal</Label>
                  <Input
                    id="goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="bg-gray-700 border-gray-600"
                  />
                </div>
                <Button
                  type="submit"
                  className="bg-[#FF9933] hover:bg-[#FFB866] text-black"
                >
                  Save Changes
                </Button>
              </CardContent>
            </form>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle>Preferences</CardTitle>
              <CardDescription>Customize your experience.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <PreferenceItem
                title="Email Notifications"
                description="Receive updates about job matches and platform news."
                defaultChecked={true}
              />
              <PreferenceItem
                title="Weekly Progress Reports"
                description="Get a summary of your weekly activity and progress."
                defaultChecked={true}
              />
              <PreferenceItem
                title="Community Digests"
                description="Receive a summary of popular forum discussions."
                defaultChecked={false}
              />
              <Button className="bg-[#FF9933] hover:bg-[#FFB866] text-black">
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Tab */}
        <TabsContent value="privacy">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle>Privacy</CardTitle>
              <CardDescription>
                Control how your information is shared.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <PreferenceItem
                title="Show Profile in Peer Network"
                description="Allow other users to see your profile and connect with you."
                defaultChecked={true}
              />
              <PreferenceItem
                title="Share Progress with Mentors"
                description="Automatically share your learning progress with your connected mentors."
                defaultChecked={true}
              />
              <Button className="bg-[#FF9933] hover:bg-[#FFB866] text-black">
                Save Privacy Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Helper component for preference items
function PreferenceItem({ title, description, defaultChecked }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-700 p-4">
      <div className="space-y-0.5">
        <Label className="text-base">{title}</Label>
        <p className="text-sm text-gray-400">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
