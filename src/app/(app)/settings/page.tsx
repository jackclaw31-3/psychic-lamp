"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/common/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const INTEGRATIONS = [
  { id: "shopify", name: "Shopify", description: "Sync products from your Shopify store", connected: true },
  { id: "woo", name: "WooCommerce", description: "Import products from WooCommerce", connected: false },
  { id: "meta", name: "Meta Ads", description: "Export directly to Facebook & Instagram Ads", connected: false },
  { id: "tiktok", name: "TikTok Ads", description: "Push creatives to TikTok Ad Manager", connected: false },
];

const NOTIF_SETTINGS = [
  { id: "gen_complete", label: "Generation complete", description: "When your AI creative finishes", defaultOn: true },
  { id: "credits_low", label: "Credits running low", description: "When credits fall below 20%", defaultOn: true },
  { id: "weekly_report", label: "Weekly performance report", description: "Summary of your creative output", defaultOn: false },
  { id: "new_templates", label: "New templates available", description: "When we add new creative templates", defaultOn: false },
];

export default function SettingsPage() {
  const [apiCopied, setApiCopied] = useState(false);

  const copyApiKey = () => {
    navigator.clipboard.writeText("cf_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
    setApiCopied(true);
    setTimeout(() => setApiCopied(false), 2000);
  };

  return (
    <div>
      <PageHeader title="Settings" description="Manage your account, integrations, and preferences." />

      <Tabs defaultValue="profile">
        <TabsList className="mb-6">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="api">API</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">Profile</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Display Name</Label>
                <Input id="name" defaultValue="Jane Doe" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" defaultValue="jane@example.com" type="email" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="store">Store URL</Label>
                <Input id="store" placeholder="yourstore.myshopify.com" />
              </div>
              <Button variant="gradient" size="sm">Save Profile</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <div className="grid gap-4 max-w-2xl">
            {INTEGRATIONS.map((int) => (
              <div key={int.id} className="flex items-center justify-between p-4 rounded-xl border border-border bg-card">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                    <Link2 className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{int.name}</p>
                      {int.connected && <Badge variant="green" className="text-[10px]">Connected</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground">{int.description}</p>
                  </div>
                </div>
                <Button variant={int.connected ? "outline" : "gradient"} size="sm">
                  {int.connected ? "Disconnect" : "Connect"}
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">Email Notifications</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {NOTIF_SETTINGS.map((n, i) => (
                <div key={n.id}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{n.label}</p>
                      <p className="text-xs text-muted-foreground">{n.description}</p>
                    </div>
                    <Switch defaultChecked={n.defaultOn} />
                  </div>
                  {i < NOTIF_SETTINGS.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
              <Button variant="gradient" size="sm">Save Preferences</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">API Access</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Use the CreativeForge API to generate creatives programmatically from your own app.</p>
              <div className="space-y-1.5">
                <Label>API Key</Label>
                <div className="flex gap-2">
                  <Input readOnly value="cf_live_••••••••••••••••••••••••••••••••" className="font-mono text-xs" />
                  <Button variant="outline" size="sm" onClick={copyApiKey} className="shrink-0 gap-1.5">
                    {apiCopied ? <><Check className="w-3.5 h-3.5 text-emerald-400" /> Copied</> : "Copy"}
                  </Button>
                </div>
              </div>
              <Button variant="outline" size="sm" className="text-destructive border-destructive/30 hover:bg-destructive/10">
                Regenerate Key
              </Button>
              <p className="text-xs text-muted-foreground">Keep your API key secret. Never share it publicly.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
