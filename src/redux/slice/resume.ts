import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Resume={
  name:string;
  email:string;
  phone:string;
  summary:string;
  skills:string;
  sociallinks:string;
  education:string;
  experience:string;
  projects:string;
}

type ResumeState = {
  resumeData: Resume | null;
  click:boolean;
};

const initialState: ResumeState = {
  resumeData : {name:'Rajneesh', email:'nitinkumar@gmail.com', phone:'7814097941', summary:'"Results-driven Marketing Specialist with 5+ years of experience in B2B SaaS, specializing in SEO and content marketing. Proven ability to drive growth, having increased organic traffic by 40% and reduced customer acquisition costs by 15% in previous roles', skills:'Frontend, Backend, Full Stack, Software Engineer', sociallinks:"https://www.github.com", education:"10th-90% 12th-85%", experience:"2+ Years of Experience in Google", projects:"Chat Application, Music Player, SmartYoutube",},
  click:false
};

const registerSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    handleRegister(state, action: PayloadAction<Resume>) {
      state.resumeData = action.payload;
    },
    handleOnClick(state, action: PayloadAction<any>){
      state.click=action.payload;
    }
  },
});

export const { handleRegister, handleOnClick } = registerSlice.actions;
export default registerSlice.reducer;
