import React, { useState } from "react";
import Template from "../../components/TemplateCard/Template";
import "./template.css";
import Template2 from "../../components/TemplateCard2/Template2";
import Template3 from "../../components/TemplateCard3/Template3";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { generatePDF } from "../../utils/pdf";
import { Button } from "@mui/material";
import { handleLogout } from "../../redux/slice/slice";
import {  handleOnClick } from "../../redux/slice/resume";

const TemplateSelection = () => {
  const navigate = useNavigate();
  const dispatch =useDispatch();
  const resumeData = useSelector((state: RootState) => state.resume.resumeData);
  // const click = useSelector((state: RootState) => state.resume.click);

  const handleClick = () => {
    // if(click){
    //   return;
    // }
      navigate("/resumeform");
      // dispatch(handleOnClick(true));
  };

  const handlelogout=()=>{
    dispatch(handleLogout());
    // dispatch(handleOnClick(false));
    navigate('/');
  }
  return (
    <div className="template_container">
      <div className="header">
        <h1 className="template_heading">Resume Template</h1>
        <Button variant="contained" sx={{ mt: 2 }} type="submit" onClick={handlelogout}>
            Logout
          </Button>
      </div>
      <div className="template">
        <div className="single_template">
          <div  onClick={handleClick}>
          <Template data={resumeData} />
        </div>
          <Button variant="contained" sx={{ mt: 2 }} type="submit" onClick={() => generatePDF("template")}>
            Download Template
          </Button>
        </div>
        <div className="single_template">
          <div  onClick={handleClick}>
          <Template2 data={resumeData} />
        </div>
          <Button variant="contained" sx={{ mt: 2 }} type="submit" onClick={() => generatePDF("template2")}>
            Download Template
          </Button>
        </div>
        <div className="single_template">
          <div  onClick={handleClick} >
          <Template3 data={resumeData} />
        </div>
          <Button variant="contained" sx={{ mt: 2 }} type="submit" onClick={() => generatePDF("template3")}>
            Download Template
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelection;
