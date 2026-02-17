export const data = {
  posts: [
    {
      id: "1",
      user: {
        id: 101,
        username: "john_doe",
        profile_pic: "/profiles/1.jpg"
      },
      image: "/posts/1.jpg",
      caption: "Beautiful sunset 🌅 #nature #peace",
      likes: 120,
      comments: [
        {
          user: "alice_wonder",
          comment: "Wow! Amazing shot 📸"
        },
        {
          user: "mark_92",
          comment: "Where is this place?"
        }
      ],
      timestamp: "2025-02-11T14:30:00Z"
    },
    {
      id: "2",
      user: {
        id: 102,
        username: "emma_stone",
        profile_pic: "/profiles/2.jpg"
      },
      image: "/posts/2.jpg",
      caption: "Morning coffee ☕ #dailyvibes",
      likes: 340,
      comments: [
        {
          user: "john_doe",
          comment: "Perfect start to the day!"
        },
        {
          user: "alex_77",
          comment: "Coffee goals ☕🔥"
        }
      ],
      timestamp: "2025-02-12T06:45:00Z"
    },
    {
      id: "3",
      user: {
        id: 103,
        username: "travel_with_me",
        profile_pic: "/profiles/3.jpg"
      },
      image: "/posts/3.jpg",
      caption: "Lost in the mountains 🏔️ #travel #adventure",
      likes: 980,
      comments: [
        {
          user: "emma_stone",
          comment: "This looks unreal 😍"
        },
        {
          user: "rohan_k",
          comment: "Adding this to my bucket list!"
        },
        {
          user: "john_doe",
          comment: "Nature at its best 🌲"
        }
      ],
      timestamp: "2025-02-13T18:20:00Z"
    }
  ],
  profile: {
    id: 101,
    username: "Jhon_pork",
    profile_pic: "/profiles/1.jpg"
  },
  suggestions: [
    {
      id: "101",
      username: "john_doe",
      profile_pic: "/profiles/1.jpg"
    },
    {
      id: "102",
      username: "emma_stone",
      profile_pic: "/profiles/2.jpg"
    },
    {
      id: "103",
      username: "travel_with_me",
      profile_pic: "/profiles/3.jpg"
    },
    {
      id: "104",
      username: "travel_without_me",
      profile_pic: "/profiles/3.jpg"
    },
    {
      id: "105",
      username: "travel_me",
      profile_pic: "/profiles/3.jpg"
    }
  ],
  story: [
    {
      id: "1",
      user: {
        id: 101,
        username: "john_doe",
        profile_pic: "/profiles/1.jpg"
      },
      image: "/story/1.jpg"
    },
    {
      id: "2",
      user: {
        id: 102,
        username: "emma_stone",
        profile_pic: "/profiles/2.jpg"
      },
      image: "/story/2.jpg",
      caption: "Morning coffee ☕ #dailyvibes",
      likes: 340
    },
    {
      id: "3",
      user: {
        id: 103,
        username: "travel_with_me",
        profile_pic: "/profiles/3.jpg"
      },
      image: "/story/3.jpg"
    }
  ],
  followers: [
    {
      id: "105",
      username: "travel_me"
    }
  ]
};
