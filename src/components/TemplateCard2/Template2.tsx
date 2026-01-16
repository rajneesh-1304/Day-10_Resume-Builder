import React from "react";
import './template2.css';

const Template2 = (data: any) => {
  return (
    <div id="template2" className="mainn2">
      <div className="leftt">
        <div className="namee">
            <h3>{data.data.name}</h3>
        </div>
        <div className="emaill">
            <p>Email : {data.data.email}</p>
            <p>Phone: {data.data.phone}</p>
        </div>
        <div className="educationn">
            <h3>Education</h3>
            <div>
                <p>{data.data.education}</p>
            </div>
        </div>
        
        <div className="contactt">
          <h3>Contact</h3>
          <p>
            {data.data.phone}
          </p>
        </div>
        <div className="skillss">
            <h3>Skills</h3>
            <div>{data.data.skills}</div>
        </div>
        <div className="sociallinkss">
            <h3>Social Links</h3>
            <div>
                <a href={data.data.sociallinks}>Linkedin</a>
            </div>
        </div>
        
        
      </div>

      <div className="rightt">
        <div className="profile_imagee">
          <img
            src="https://img.freepik.com/premium-photo/corporate-portrait-smile-with-business-man-office-start-professional-career-as-intern-company-confident-happy-formal-employee-suit-workplace-administration-job_590464-381612.jpg?semt=ais_hybrid&w=740&q=80"
            alt="" height="250px" width="220px"
          />
        </div>
        
        <div className="summaryy">
          <h2>Professional Summary:</h2>
          <p className="sum">
            {data.data.summary}
          </p>
        </div>
        
      </div>

    </div>
  );
};

export default Template2;
