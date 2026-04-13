"use client"

import * as React from "react"

export type AssetType = "Video" | "Image";
export type AssetStatus = "Active" | "Scanning" | "Critical";

export interface Asset {
  id: string;
  title: string;
  type: AssetType;
  platform: string;
  status: AssetStatus;
  matches: number;
  date: string;
  thumbnail: string;
}

export interface Detection {
  id: string;
  timestamp: string;
  platform: string;
  similarity: number;
  status: 'Critical' | 'Warning' | 'Info';
  location: string;
  assetTitle: string;
}

export interface Match {
  id: number;
  assetTitle: string;
  detectedUrl: string;
  similarity: number;
  platform: string;
  status: string;
  time: string;
}

interface AppContextType {
  assets: Asset[];
  matches: Match[];
  detections: Detection[];
  addAsset: (asset: Omit<Asset, "id">) => void;
  removeAsset: (id: string) => void;
  notifications: number;
  clearNotifications: () => void;
}

const AppContext = React.createContext<AppContextType | undefined>(undefined);

const initialAssets: Asset[] = [
  {
    id: "1",
    title: "Lakers vs Celtics - Q4 Highlights",
    type: "Video",
    platform: "YouTube",
    status: "Active",
    matches: 12,
    date: "2024-03-12",
    thumbnail: "bg-primary-600"
  },
  {
    id: "2",
    title: "Mbappe Goal Celebration - PSG",
    type: "Image",
    platform: "Instagram",
    status: "Active",
    matches: 5,
    date: "2024-03-11",
    thumbnail: "bg-primary-600"
  },
  {
    id: "3",
    title: "F1 Monaco Grand Prix Start",
    type: "Video",
    platform: "Twitter",
    status: "Scanning",
    matches: 0,
    date: "2024-03-10",
    thumbnail: "bg-primary-600"
  },
  {
    id: "4",
    title: "Super Bowl LVIII Winning Play",
    type: "Video",
    platform: "YouTube",
    status: "Critical",
    matches: 84,
    date: "2024-03-10",
    thumbnail: "bg-primary-600"
  }
];

const initialMatches: Match[] = [
  {
    id: 1,
    assetTitle: "Lakers vs Celtics - Q4 Highlights",
    detectedUrl: "youtube.com/watch?v=xyz789",
    similarity: 98,
    platform: "YouTube",
    status: "Flagged",
    time: "2 mins ago"
  },
  {
    id: 2,
    assetTitle: "Mbappe Goal Celebration",
    detectedUrl: "instagram.com/reels/abc123",
    similarity: 92,
    platform: "Instagram",
    status: "Detected",
    time: "15 mins ago"
  }
];
const initialDetections: Detection[] = [
  {
    id: "d1",
    timestamp: "10:42:01",
    platform: "Twitter",
    similarity: 98.4,
    status: 'Critical',
    location: "EU-WEST",
    assetTitle: "Super Bowl LVIII Winning Play"
  },
  {
    id: "d2",
    timestamp: "10:41:45",
    platform: "Instagram",
    similarity: 82.1,
    status: 'Warning',
    location: "US-EAST",
    assetTitle: "Lakers vs Celtics - Q4 Highlights"
  },
  {
    id: "d3",
    timestamp: "10:40:12",
    platform: "YouTube",
    similarity: 45.3,
    status: 'Info',
    location: "ASIA-SOUTH",
    assetTitle: "F1 Monaco Grand Prix Start"
  }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [assets, setAssets] = React.useState<Asset[]>(initialAssets);
  const [matches] = React.useState<Match[]>(initialMatches);
  const [detections] = React.useState<Detection[]>(initialDetections);
  const [notifications, setNotifications] = React.useState(3);

  const addAsset = (newAsset: Omit<Asset, "id">) => {
    const asset: Asset = {
      ...newAsset,
      id: Math.random().toString(36).substring(2, 9)
    };
    setAssets(prev => [asset, ...prev]);
  };

  const removeAsset = (id: string) => {
    setAssets(prev => prev.filter(a => a.id !== id));
  };

  const clearNotifications = () => setNotifications(0);

  return (
    <AppContext.Provider value={{ 
      assets, 
      matches, 
      detections, 
      addAsset, 
      removeAsset, 
      notifications,
      clearNotifications 
    }}>
      {children}
    </AppContext.Provider>
  );
}


export function useAppContext() {
  const context = React.useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
