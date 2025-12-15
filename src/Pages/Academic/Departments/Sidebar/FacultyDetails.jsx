import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Section({ title, content }) {
  const [open, setOpen] = useState(false);

  if (!content) return null;

  return (
    <div className="border rounded-lg">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-4 py-3 font-semibold bg-gray-50"
      >
        {title}
      </button>
      {open && (
        <div className="p-4 text-gray-700 whitespace-pre-line">
          {content}
        </div>
      )}
    </div>
  );
}

export default function FacultyDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/faculty/${id}`)
      .then(res => setData(res.data));
  }, [id]);

  if (!data) return null;

  return (
    <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow">
      <div className="flex gap-8">
        <img
          src={data.photoURL}
          className="w-48 h-48 rounded-md object-cover"
        />
        <div>
          <h1 className="text-2xl font-semibold">{data.fullName}</h1>
          <p className="text-blue-700">{data.designation}</p>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <Section title="Biography" content={data.biography} />
        <Section title="Education" content={data.education} />
        <Section title="Awards & Achievements" content={data.awards} />
        <Section title="Publications" content={data.publications} />
        <Section title="Ongoing Research" content={data.ongoingResearch} />
        <Section title="Projects Under Supervision" content={data.projects} />
        <Section title="Technical Skills" content={data.skills} />
        <Section title="Other Duties" content={data.duties} />
        <Section title="Training / Workshop" content={data.training} />
        <Section title="Additional Position" content={data.additionalPosition} />
        <Section title="Interests" content={data.interests} />
      </div>
    </div>
  );
}
