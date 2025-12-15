import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import useAxios from "../../../hooks/useAxios";
import axios from "axios";

export default function RegisterPage() {
  const { register, handleSubmit, setValue, watch } = useForm();
  const { createuser, userupdate } = useAuth();
  const axiosInstance = useAxios();
  const navigate = useNavigate();

  const [photoURL, setPhotoURL] = useState("");
  const [preview, setPreview] = useState(null);
  const [checking, setChecking] = useState(false);
  const [idValid, setIdValid] = useState(null); // null | true | false
  const [userInfo, setUserInfo] = useState(null);

  const universityId = watch("universityId");

  // 🔹 Check ID & fetch data
  const checkUniversityID = async (id) => {
    setChecking(true);
    setIdValid(null);

    try {
      const res = await axiosInstance.get(`/users/by-id/${id}`);
      if (res.data.exists) {
        setUserInfo(res.data.user);
        setIdValid(true);

        // Auto fill (read only)
        setValue("name", res.data.user.name);
        setValue("department", res.data.user.department);
        setValue("batch", res.data.user.batch);
        setValue("role", res.data.user.role);
      } else {
        setUserInfo(null);
        setIdValid(false);
      }
    } catch {
      setIdValid(false);
    }

    setChecking(false);
  };

  // 🔹 Trigger check when full ID typed
  useEffect(() => {
    if (!universityId) {
      setIdValid(null);
      setUserInfo(null);
      return;
    }

    if (universityId.length === 11) {
      checkUniversityID(universityId);
    }
  }, [universityId]);

  // 🔹 Submit
  const onSubmit = async (data) => {
    if (!idValid) return alert("Invalid University ID");

    const result = await createuser(data.email, data.password);

    await axiosInstance.post("/register", {
      user_id: data.universityId,
      email: data.email,
      imgurl: photoURL,
      last_login: new Date().toISOString()
    });

    await userupdate({
      displayName: data.name,
      photoURL
    });

    navigate("/profile");
  };

  // 🔹 Image upload + preview
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Local preview
    setPreview(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGE_UPLOAD_API_KEY}`,
      formData
    );

    setPhotoURL(res.data.data.display_url);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-xl mx-auto">

      {/* University ID */}
      <div className="relative">
        <input
          {...register("universityId", { required: true })}
          className="input input-bordered w-full"
          placeholder="University ID (232-115-183)"
        />

        {checking && (
          <span className="absolute right-3 top-3 loading loading-spinner loading-sm"></span>
        )}
      </div>

      {!universityId && (
        <p className="text-gray-500 text-sm">
          Please enter your University ID
        </p>
      )}

      {universityId && universityId.length < 11 && (
        <p className="text-gray-400 text-sm">
          Format: 232-115-183
        </p>
      )}

      {idValid === false && !checking && (
        <p className="text-red-500">
          Invalid University ID
        </p>
      )}

      {idValid === true && (
        <p className="text-green-600">
          University ID verified ✔
        </p>
      )}

      {/* Skeleton Loading */}
      {checking && (
        <div className="grid grid-cols-2 gap-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="h-10 bg-gray-200 animate-pulse rounded"></div>
          ))}
        </div>
      )}

      {/* Auto filled data */}
      {idValid && userInfo && (
        <div className="grid grid-cols-2 gap-4">
          <input readOnly value={userInfo.name} className="input bg-gray-100" />
          <input readOnly value={userInfo.department} className="input bg-gray-100" />
          <input readOnly value={userInfo.batch} className="input bg-gray-100" />
          <input readOnly value={userInfo.role} className="input bg-gray-100" />
        </div>
      )}

      {/* Editable Fields */}
      <fieldset disabled={!idValid} className="space-y-4">

        <input
          {...register("email", { required: true })}
          type="email"
          className="input input-bordered w-full"
          placeholder="Email"
        />

        <input
          {...register("password", { required: true })}
          type="password"
          className="input input-bordered w-full"
          placeholder="Password"
        />

        {/* Image upload + preview */}
        <div className="flex flex-col items-center gap-3">
          <label className="cursor-pointer">
            <div className="w-28 h-28 rounded-full border-2 border-dashed border-primary flex items-center justify-center overflow-hidden bg-gray-50 hover:opacity-80 transition">
              {preview ? (
                <img src={preview} className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-400 text-sm">Upload Photo</span>
              )}
            </div>
            <input type="file" hidden onChange={handleImageUpload} />
          </label>

          {preview && (
            <p className="text-green-600 text-sm">
              Image selected ✔
            </p>
          )}
        </div>

        <button className="btn btn-primary w-full">
          Create Account
        </button>
      </fieldset>
    </form>
  );
}
