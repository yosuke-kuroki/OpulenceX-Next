"use client";

import NextImage from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Shield,
  Star,
  Award,
  Users,
  TrendingUp,
  Palette,
  Crown,
  Heart,
  Share2,
  Edit,
  ArrowLeft,
  Calendar,
  MapPin,
  Link as LinkIcon,
  Instagram,
  Twitter,
  Globe,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";

const Profile = () => {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  // Mock user data - in a real app, this would be fetched based on the user ID
  const user = {
    id: id || "1",
    name: "Alexandra Chen",
    username: "@alexchen_art",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200&h=200&fit=crop&crop=face",
    coverImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=400&fit=crop",
    bio: "Digital artist exploring the intersection of surrealism and technology. Creating immersive experiences that challenge perception.",
    verified: true,
    rank: "Diamond",
    location: "San Francisco, CA",
    website: "https://alexchen.art",
    joinDate: "March 2023",
    social: {
      twitter: "@alexchen_art",
      instagram: "@alexchen.creates",
    },
    stats: {
      totalSales: "1,247 XRP",
      followers: "45.2K",
      following: "892",
      worksCount: 156,
      collections: 12,
      favorited: 2847,
    },
  };

  const createdWorks = [
    {
      id: 1,
      title: "Digital Dreams #001",
      image:
        "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=300&h=300&fit=crop",
      price: "125 XRP",
      likes: 234,
    },
    {
      id: 2,
      title: "Neon Reflections",
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=300&fit=crop",
      price: "89 XRP",
      likes: 189,
    },
    {
      id: 3,
      title: "Abstract Thoughts",
      image:
        "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=300&h=300&fit=crop",
      price: "156 XRP",
      likes: 312,
    },
  ];

  const getRankIcon = (rank: string) => {
    switch (rank) {
      case "Diamond":
        return <Crown className="w-4 h-4 text-blue-400" />;
      case "Platinum":
        return <Award className="w-4 h-4 text-purple-400" />;
      case "Gold":
        return <Star className="w-4 h-4 text-gold" />;
      default:
        return <Shield className="w-4 h-4 text-gray-400" />;
    }
  };

  const getRankColor = (rank: string) => {
    switch (rank) {
      case "Diamond":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "Platinum":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "Gold":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <div className="min-h-screen bg-background pt-[88px]">
      <Header />
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-opalescent/5"></div>
      <div className="absolute top-20 left-1/4 w-32 h-32 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 right-1/4 w-40 h-40 bg-opalescent/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Back Button */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold transition-all duration-300 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:-translate-x-1" />
            Back
          </Button>
        </div>

        {/* Profile Header */}
        <div className="relative mb-8">
          {/* Cover Image */}
          <div className="h-64 lg:h-80 rounded-2xl overflow-hidden bg-gradient-to-r from-gold/20 to-opalescent/20 relative">
            <NextImage
              src={user.coverImage}
              alt="Cover"
              width={1200}
              height={400}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"></div>
          </div>

          {/* Profile Info */}
          <div className="relative -mt-20 ml-8">
            <div className="flex flex-col lg:flex-row lg:items-end gap-6">
              <div className="relative">
                <NextImage
                  src={user.avatar}
                  alt={user.name}
                  width={128}
                  height={128}
                  className="w-32 h-32 rounded-full object-cover border-4 border-background shadow-luxury"
                />
                {user.verified && (
                  <div className="absolute -bottom-2 -right-2 p-2 bg-green-500 rounded-full border-4 border-background">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 pb-4">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-bold text-foreground font-elegant">
                        {user.name}
                      </h1>
                      <Badge
                        className={`${getRankColor(user.rank)} border text-sm`}
                      >
                        {getRankIcon(user.rank)}
                        <span className="ml-1">{user.rank}</span>
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-lg mb-2">
                      {user.username}
                    </p>
                    <p className="text-foreground max-w-2xl leading-relaxed">
                      {user.bio}
                    </p>

                    <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {user.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Joined {user.joinDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <LinkIcon className="w-4 h-4" />
                        <a
                          href={user.website}
                          className="text-gold hover:text-gold-muted transition-colors"
                        >
                          {user.website.replace("https://", "")}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-4">
                      <a
                        href={`https://twitter.com/${user.social.twitter.replace("@", "")}`}
                        className="text-muted-foreground hover:text-blue-400 transition-colors"
                      >
                        <Twitter className="w-5 h-5" />
                      </a>
                      <a
                        href={`https://instagram.com/${user.social.instagram.replace("@", "")}`}
                        className="text-muted-foreground hover:text-pink-400 transition-colors"
                      >
                        <Instagram className="w-5 h-5" />
                      </a>
                      <a
                        href={user.website}
                        className="text-muted-foreground hover:text-gold transition-colors"
                      >
                        <Globe className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white">
                      <Users className="w-4 h-4 mr-2" />
                      Follow
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <Card className="bg-card/50 backdrop-blur-xl border-border mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 text-center">
              <div>
                <p className="text-2xl font-bold text-gold">
                  {user.stats.totalSales}
                </p>
                <p className="text-sm text-muted-foreground">Total Sales</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {user.stats.worksCount}
                </p>
                <p className="text-sm text-muted-foreground">Artworks</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {user.stats.collections}
                </p>
                <p className="text-sm text-muted-foreground">Collections</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {user.stats.followers}
                </p>
                <p className="text-sm text-muted-foreground">Followers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {user.stats.following}
                </p>
                <p className="text-sm text-muted-foreground">Following</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {user.stats.favorited}
                </p>
                <p className="text-sm text-muted-foreground">Favorited</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="created" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-xl">
            <TabsTrigger value="created">Created</TabsTrigger>
            <TabsTrigger value="collected">Collected</TabsTrigger>
            <TabsTrigger value="favorited">Favorited</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="created" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {createdWorks.map((work) => (
                <Card
                  key={work.id}
                  className="bg-card/50 backdrop-blur-xl border-border hover:border-gold/30 transition-all duration-300 hover:scale-105 hover:shadow-luxury group overflow-hidden cursor-pointer"
                >
                  <div className="relative">
                    <NextImage
                      src={work.image}
                      alt={work.title}
                      width={300}
                      height={300}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 w-8 p-0"
                      >
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-2">
                      {work.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-gold font-bold">{work.price}</span>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">{work.likes}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="collected" className="mt-8">
            <div className="text-center py-20">
              <Palette className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No collected items to display
              </p>
            </div>
          </TabsContent>

          <TabsContent value="favorited" className="mt-8">
            <div className="text-center py-20">
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No favorited items to display
              </p>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="mt-8">
            <div className="text-center py-20">
              <TrendingUp className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No recent activity to display
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
