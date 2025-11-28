import logo from './logo.svg';
import './App.css';
import Headers from './companent/Headers';
import Home from './companent/Home';
import Contact from './companent/Contact';

import Services from './companent/Services';
import Skin from './pages/Skin'
import Lasers from './pages/Laser';
import Body from './pages/Body';
import Composite from './pages/Composite'
import Dentalven from './pages/Dentalven';
import Rootcanal from './pages/Rootcanal';
import Snaponsmile from './pages/Snaponsmile';
import Teethbleaching from './pages/Teethbleaching';
import Teethdentures from './pages/Teethdentures';
import Toothcomrest from './pages/Toothcomrest';
import BracesMC from './pages/BracesMC';
import Dent_crown_brid from './pages/Dent_crown_brid';
import Teeth_scal_polish from './pages/Teeth_scal_polish';
import Gum_dise_tre from './pages/Gum_dise_tre';

import Ayurvedic_Hair_t from './pages/Ayurvedic_Hair_t';
import Analysis_individual from './pages/Analysis_individual';
import Skin_diseases from './pages/Skin_diseases';
import Ayurvedic_diet_plan from './pages/Ayurvedic_diet_plan';
import Panchakrma_treat from './pages/Panchakrma_treat';
import Gastro_dise_treat from './pages/Gastro_dise_treat';
import Pcos_treatment from './pages/Pcos_treatment';

import Ultrasound_therapy from './pages/Ultrasound _therapy';
import Electrotherapy from './pages/Electrotherapy';
import Pelvic_floor_therapy from './pages/Pelvic_floor_therapy';
import Scoliosis_treatment from './pages/Scoliosis_treatment';
import Functional_exercises from './pages/Functional_exercises';
import Dry_needling from './pages/Dry_needling';

import Gastrointestinal_disorders from './pages/Gastrointestinal_disorders';
import Allergy_management from './pages/Allergy_management';
import Wound_stitching from './pages/Wound_stitching';
import Minor_injury_care from './pages/Minor_injury_care';
import Acute_infections_care from './pages/Acute_infections_care';
import Dyslipidemia_care from './pages/Dyslipidemia_care';
import Slimming_programs from './pages/Slimming_programs';
import Thyroid_dysfunction_solutions from './pages/Thyroid_dysfunction_solutions';
import Asthma_copd_expertise from './pages/Asthma_copd_expertise';
import Diabetes_mellitus_care from './pages/Diabetes_mellitus_care';
import Hypertension_managemen from './pages/Hypertension_managemen';
import Routine_checkups from './pages/Routine_checkups';
import Physical_examinations from './pages/Physical_examinations';

import Signature_hydra_facial from './pages/Signature_hydra_facial';
import Prp_facial from './pages/Prp_facial';
import Golden_elixir_facial from './pages/Golden_elixir_facial';
import Oxygeneo_illuminate_facial from './pages/Oxygeneo_illuminate_facial';
import Exosomes_facial from './pages/Exosomes_facial';

import Treatment from './companent/Treatment';
import Doctors from './companent/DR_doctor'

import Aesthetic_dermatology from './pages/Aesthetic_dermatology';
import Dental_clinic from './pages/Dental_clinic';
import Ayurveda_clinic from './pages/Ayurveda_clinic';
import Physiotherapy_clinic from './pages/Physiotherapy_clinic';
import General_physician from './pages/General_physician';
import Facial_clinic from './pages/Facial_clinic';

import Skin_booster from './pages/Skin_booster';
import Derma_roller from './pages/Derma_roller';
import Skin_tightening from './pages/Skin_tightening';
import Microdermabrasion from './pages/Microdermabrasion';
import Skin_Allergy_t from './pages/Skin_Allergy_t';
import Botox_hyperhidrosis from './pages/Botox_hyperhidrosis';
import Carboxy_therapy from './pages/Carboxy_therapy';
import Electrolysis from './pages/Electrolysis';
import Fillers from './pages/Fillers';
import Botox from './pages/Botox';
import Pigmentation from './pages/Pigmentation';
import Dark_circle from './pages/Dark_circle';
import Facials from './pages/Facials';
import Hifu from './pages/Hifu';
import Mesotherapy from './pages/Mesotherapy';
import FacePRP from './pages/FacePRP';

import HairLoss from './pages/HairLoss';
import HairGrowth from './pages/HairGrowth';
import HairPRP from './pages/HairPRP';
import hairRemoval from './pages/HairRemoval';

import SpiderVeins from './pages/SpiderVeins';
import CarbonLaser from './pages/CarbonLaser';
import FractionalLaser from './pages/FractionalLaser';
import LaserRejuvenation from './pages/LaserRejuvenation';
import LaserBleaching from './pages/LaserBleaching';
import BirthmarkRemoval from './pages/BirthmarkRemoval';
import FemaleGenitalRejuvenation from './pages/FemaleGenitalRejuvenation';
import ScarRemoval from './pages/ScarRemoval';
import MoleRemoval from './pages/MoleRemoval';
import NailFungus from './pages/NailFungus';
import TattooRemoval from './pages/TattooRemoval';
import EximiaBody from './pages/EximiaBody';
import IvDrip from './pages/IvDrip';


import {BrowserRouter,Routes,Route, Navigate } from 'react-router-dom';
import Hairs from './pages/Hairs';
import { ImOffice } from 'react-icons/im';
import HairRemoval from './pages/HairRemoval';

function App() {
  return (
    <>
     <BrowserRouter>
       <Headers/>
      <Routes>

        <Route path="/" element={<Navigate to="/home" replace />} />

         <Route path="/home" element={<Home/>}/>
         
         <Route path="/aesthetic_dermatology/skin-treatments" element={<Skin />} />
         <Route path="/aesthetic_dermatology/skin-treatments/skin-booster" element={<Skin_booster />} />
         <Route path="/aesthetic_dermatology/skin-treatments/derma-roller" element={<Derma_roller/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/skin-tightening" element={<Skin_tightening/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/microdermabrasion" element={<Microdermabrasion/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/skin-allergy" element={<Skin_Allergy_t/>}/> 
         <Route path="/aesthetic_dermatology/skin-treatments/botox-hyperhidrosis" element={<Botox_hyperhidrosis/>}/>    
         <Route path="/aesthetic_dermatology/skin-treatments/carboxy-therapy" element={<Carboxy_therapy/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/electrolysis" element={<Electrolysis/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/fillers" element={<Fillers/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/botox" element={<Botox/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/pigmentation" element={<Pigmentation/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/dark-circle" element={<Dark_circle/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/facials" element={<Facials/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/hifu" element={<Hifu/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/Mesotherapy" element={<Mesotherapy/>}/>
         <Route path="/aesthetic_dermatology/skin-treatments/face-PRP" element={<FacePRP/>}/>


         <Route path="/aesthetic_dermatology/hair-treatments" element={<Hairs/>}/>
         <Route path="/aesthetic_dermatology/hair-treatments/hair-loss" element={<HairLoss/>}/>
         <Route path="/aesthetic_dermatology/hair-treatments/hair-growth" element={<HairGrowth/>}/>
         <Route path="/aesthetic_dermatology/hair-treatments/hairPRP" element={<HairPRP/>}/>
         <Route path="/aesthetic_dermatology/hair-treatments/hair-removal" element={<HairRemoval/>}/>



         <Route path="/aesthetic_dermatology/laser-treatments" element={<Lasers/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/spider-veins" element={<SpiderVeins/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/carbon-laser" element={<CarbonLaser/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/fractional-laser" element={<FractionalLaser/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/laser-bleaching" element={<LaserBleaching/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/birthmark-Removal" element={<BirthmarkRemoval/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/female-genital-rejuvenation" element={<FemaleGenitalRejuvenation/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/laser-rejuvenation" element={<LaserRejuvenation/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/scar-removal" element={<ScarRemoval/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/mole-removal" element={<MoleRemoval/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/nail-fungus" element={<NailFungus/>}/>
         <Route path="/aesthetic_dermatology/laser-treatments/tattoo-removal" element={<TattooRemoval/>}/>

         <Route path="/aesthetic_dermatology/body-treatments" element={<Body/>}/>
         <Route path="/aesthetic_dermatology/body-treatments/eximia-body" element={<EximiaBody/>}/>
         <Route path="/aesthetic_dermatology/body-treatments/iv-drip" element={<IvDrip/>}/>
        
         <Route path="/dental/composite-veneers" element={<Composite/>}/>
         <Route path="/dental/dental-veneer" element={<Dentalven/>}/>
         <Route path="/dental/root-canal-treatment" element={<Rootcanal/>}/>
         <Route path="/dental/snap-on-smile" element={<Snaponsmile/>}/>
         <Route path="/dental/teeth-bleaching" element={<Teethbleaching/>}/>
         <Route path="/dental/Teeth-denture" element={<Teethdentures/>}/>
         <Route path="/dental/teeth-composite-restoration" element={<Toothcomrest/>}/>
         <Route path="/dental/braces-metal-ceramic" element={<BracesMC/>}/>
         <Route path="/dental/dental-crown-bridges" element={<Dent_crown_brid/>}/>
         <Route path="/dental/teeth-scaling-polishing" element={<Teeth_scal_polish/>}/>
         <Route path="/dental/gum-disease-treatment" element={<Gum_dise_tre/>}/>
         <Route path="/services" element={<Services/>}/>


         <Route path="/ayurveda/ayurvedic-hairfall-treatment" element={<Ayurvedic_Hair_t/>}/>
         <Route path="/ayurveda/analysis-of-individual" element={<Analysis_individual/>}/>
         <Route path="/ayurveda/skin-diseases-treatment" element={<Skin_diseases/>}/>
         <Route path="/ayurveda/ayurvedic-diet-plan" element={<Ayurvedic_diet_plan/>}/>
         <Route path="/ayurveda/panchakarma-treatment" element={<Panchakrma_treat/>}/>
         <Route path="/ayurveda/gastrointestinal-diseases-treatment" element={<Gastro_dise_treat/>}/>
         <Route path="/ayurveda/ayurvedic-dandruff-treatment" element={<Pcos_treatment/>}/>

         <Route path="/treats" element={<Treatment/>}/>
         <Route path="/doct" element={<Doctors/>}/>
         

         <Route path="/physiotherapy/ultrasound-therapy" element={<Ultrasound_therapy/>}/>
         <Route path="/physiotherapy/electrotherapy" element={<Electrotherapy/>}/>
         <Route path="/physiotherapy/pelvic-floor-therapy" element={<Pelvic_floor_therapy/>}/>
         <Route path="/physiotherapy/scoliosis-treatment" element={<Scoliosis_treatment/>}/>
         <Route path="/physiotherapy/functional-exercises" element={<Functional_exercises/>}/>
         <Route path="/physiotherapy/dry-needling" element={<Dry_needling/>}/>

         <Route path="/general-physician/gastrointestinal-disorders" element={<Gastrointestinal_disorders/>}/>
         <Route path="/general-physician/management-of-allergy" element={<Allergy_management/>}/>
         <Route path="/general-physician/wound-stitching-services" element={<Wound_stitching/>}/>
         <Route path="/general-physician/minor-injury-care" element={<Minor_injury_care/>}/>
         <Route path="/general-physician/treatment-of-acute-infections" element={<Acute_infections_care/>}/>
         <Route path="/general-physician/dyslipidemia-diagnosis-and-treatment" element={<Dyslipidemia_care/>}/>
         <Route path="/general-physician/personalized-slimming-programs" element={<Slimming_programs/>}/>
         <Route path="/general-physician/thyroid-dysfunction-solutions" element={<Thyroid_dysfunction_solutions/>}/>
         <Route path="/general-physician/asthma-and-copd-expertise" element={<Asthma_copd_expertise/>}/>
         <Route path="/general-physician/diabetes-mellitus-care" element={<Diabetes_mellitus_care/>}/>
          <Route path="/general-physician/specialized-hypertension-management" element={<Hypertension_managemen/>}/>
          <Route path="/general-physician/expertise-in-routine-check-ups" element={<Routine_checkups/>}/>
          <Route path="/general-physician/comprehensive-physical-examinations" element={<Physical_examinations/>}/>

          <Route path="/facial/signature-hydra-facial" element={<Signature_hydra_facial/>}/>
          <Route path="/facial/prp" element={<Prp_facial/>}/>
          <Route path="/facial/golden-elixir-facial" element={<Golden_elixir_facial/>}/>
          <Route path="/facial/oxygeneo-illuminate-facial" element={<Oxygeneo_illuminate_facial/>}/>
          <Route path="/facial/exosomes-facial-dubai" element={<Exosomes_facial/>}/>


         <Route path="/aesthetic_dermatology" element={<Aesthetic_dermatology/>}/>
         <Route path="/dental" element={<Dental_clinic/>}/>
         <Route path="/ayurveda" element={<Ayurveda_clinic/>}/>
         <Route path="/physiotherapy" element={<Physiotherapy_clinic/>}/>
         <Route path="/general-physician" element={<General_physician/>}/>
         <Route path="/facial" element={<Facial_clinic/>}/>
         
                  
         <Route path="/contact" element={<Contact/>}/>
         
         
         
         
         
       </Routes>
      </BrowserRouter>
             
        </>
  );
}

export default App;