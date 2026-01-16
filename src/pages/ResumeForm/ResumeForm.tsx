import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { handleCurrentUser } from "../../redux/slice/slice";
import { db } from "../../config/firebase";
import "./resumeform.css";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { handleRegister } from "../../redux/slice/resume";

const ResumeFormSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z
    .string()
    .min(1, { message: "Phone number is required" })
    .max(10, { message: "Enter a valid phone number" })
    .regex(/^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/, "Invlaid Phone Number"),
  summary: z.string().min(10, "Summary must be at least 10 characters"),
  education: z.string().min(5, "Education must be at least 5 characters"),
  skills: z.string().min(5, "Skills must be at least 5 characters"),
  workexperience: z.string().min(10, "Work Experience must be at least 10 characters"),
  projects: z.string().min(10, "Projects must be at least 10 characters"),
  sociallinks: z.string().min(5, "Social Links must be at least 5 characters"),
});

type ResumeFormInputs = z.infer<typeof ResumeFormSchema>;

interface UserState {
  users: ResumeFormInputs[];
  isAuthenticated: boolean;
}

interface RootState {
  auth: {
    currUser: {
      id: string;
      name: string;
      email: string;
      photoUrl: string | null;
    } | null;
    isAuthenticated: boolean;
  };
}

export default function ResumeForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleClose = (event: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(ResumeFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      summary: "",
      education: "",
      skills: "",
      workexperience: "",
      projects: "",
      sociallinks: "",
    },
  });

  const onSubmit = async (data: ResumeFormInputs) => {
    try {
      const resumeData = {
        ...data,
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, "resumeform"), resumeData);
      dispatch(
        handleRegister({
          name: data.name,
          email: data.email,
          phone: data.phone,
          summary: data.summary,
          skills: data.skills,
          sociallinks: data.sociallinks,
          education: data.education,
          experience: data.workexperience,
          projects: data.projects,
        })
      );

      setSnackbarMessage("Resume Form submitted successfully!");
      setSnackbarOpen(true);
      reset();

      setTimeout(() => navigate("/templateselection"), 1200);
    } catch (error) {
      console.error(error);
      setSnackbarMessage("Cannot Submit Form");
      setSnackbarOpen(true);
    }
  };

  return (
    <div className="main">
      <div style={{fontSize:"40px", marginBottom:"20px"}}>Register Form</div>
      <form onSubmit={handleSubmit(onSubmit)} className="form_container">
        <Box sx={{ display: "flex", flexDirection: "column", width: 400,  gap: 1 }}>
          <FormControl variant="standard">
            <TextField
              label="Name"
              variant="outlined"
              {...register("name")}
              error={!!errors.name}
              helperText={errors.name ? errors.name.message : ""}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="Email"
              variant="outlined"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email ? errors.email.message : ""}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="Phone"
              variant="outlined"
              inputProps={{
                min: 0,
                id: "distance-input",
                style: { textAlign: "center" },
              }}
              {...register("phone")}
              error={!!errors.phone}
              helperText={errors.phone ? errors.phone.message : ""}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="Summary"
              variant="outlined"
              {...register("summary")}
              error={!!errors.summary}
              helperText={errors.summary ? errors.summary.message : ""}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="Skills"
              variant="outlined"
              {...register("skills")}
              error={!!errors.skills}
              helperText={errors.skills ? errors.skills.message : ""}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="WorkExperience"
              variant="outlined"
              {...register("workexperience")}
              error={!!errors.workexperience}
              helperText={errors.workexperience ? errors.workexperience.message : ""}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="Education"
              variant="outlined"
              {...register("education")}
              error={!!errors.education}
              helperText={errors.education ? errors.education.message : ""}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="Projects"
              variant="outlined"
              {...register("projects")}
              error={!!errors.projects}
              helperText={errors.projects ? errors.projects.message : ""}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="LinkedIn Profile Link"
              variant="outlined"
              {...register("sociallinks")}
              error={!!errors.sociallinks}
              helperText={errors.sociallinks ? errors.sociallinks.message : ""}
            />
          </FormControl>
          

          <Button variant="contained" sx={{ mt: 2 }} type="submit">
            Submit
          </Button>
        </Box>
      </form>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={handleClose}
        message={snackbarMessage}
      />
    </div>
  );
}
