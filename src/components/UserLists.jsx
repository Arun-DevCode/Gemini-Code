import React, { useState } from "react";
import getProfileMatchers from "../../services/Gemini.Config";

const users = [
  {
    id: 1,
    name: "Sarah Chen",
    offers: [
      {
        teaching: ["Python", "System Design", "Cloud Architecture"],
        needs: ["Public Speaking", "Spanish", "UI/UX Design"],
      },
    ],
  },
  {
    id: 2,
    name: "Marcus Thorne",
    offers: [
      {
        teaching: ["Brand Strategy", "SEO", "Copywriting"],
        needs: ["Data Analysis", "SQL", "Video Editing"],
      },
    ],
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    offers: [
      {
        teaching: ["Adobe Illustrator", "Typography", "Logo Branding"],
        needs: ["HTML/CSS", "React", "Photography"],
      },
    ],
  },
  {
    id: 4,
    name: "David Park",
    offers: [
      {
        teaching: ["Machine Learning", "Statistics", "R Programming"],
        needs: ["Project Management", "French", "Financial Modeling"],
      },
    ],
  },
  {
    id: 5,
    name: "Amina Jallow",
    offers: [
      {
        teaching: ["Agile Methodology", "Product Roadmap", "User Research"],
        needs: ["Generative AI", "Public Speaking", "Negotiation"],
      },
    ],
  },
];

export default function UserLists() {
  const [matchedUsers, setMatchUsers] = useState(users);
  const [searchItem, setSearchItem] = useState("");

  const handleGetUsermatch = async () => {
    const matchers = (await getProfileMatchers(searchItem, users)) || [];
    setMatchUsers(matchers);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Learning Community
      </h2>

      <div className="flex items-center space-x-4">
        <input
          type="text"
          onChange={(e) => setSearchItem(e.target.value)}
          placeholder="Search for learn or teach.."
          className="w-96 my-12 p-3.5 py-2 shadow border border-gray-300 rounded-md"
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 "
          onClick={handleGetUsermatch}
        >
          Get Match
        </button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {users &&
          users?.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-200 relative"
            >
              <h3 className="text-xl font-semibold text-blue-600 mb-4">
                {user.name}
              </h3>
              {/* Match % */}
              <div className="bg-sky-500 text-white rounded-full w-10 p-1.5 h-10 absolute top-3 right-3">
                10%
              </div>
              {user.offers.map((offer, index) => (
                <div key={index} className="space-y-4">
                  {/* Teaching Section */}
                  <div>
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-wide">
                      Teaching
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {offer.teaching.map((skill) => (
                        <span
                          key={skill}
                          className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Needs Section */}
                  <div>
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-wide">
                      Wants to Learn
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {offer.needs.map((skill) => (
                        <span
                          key={skill}
                          className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}
