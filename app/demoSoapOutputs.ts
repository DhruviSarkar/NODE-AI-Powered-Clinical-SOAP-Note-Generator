type DemoSoapOutput = {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  missing_information: string[];
  safety_flags: string[];
};

export const demoSoapOutputs: Record<string, DemoSoapOutput> = {
  "Nutritional rickets": {
    subjective:
      "18-month-old with caregiver concern for bowed legs and delayed independent walking. Diet consists mostly of almond milk, cereal, and fruit. No vitamin supplementation and minimal sun exposure reported. No fractures reported; caregiver notes discomfort with prolonged standing.",
    objective:
      "Exam notable for bilateral leg bowing and mild wrist widening. Growth chart shows weight at the 25th percentile and length at the 10th percentile.",
    assessment:
      "Suspected nutritional rickets based on lower extremity bowing, wrist widening, limited vitamin D/calcium intake, and minimal sun exposure. Diagnosis requires laboratory and radiographic confirmation.",
    plan:
      "Obtain calcium, phosphorus, alkaline phosphatase, PTH, 25-OH vitamin D, and renal function testing. Obtain wrist/knee radiographs. Counsel caregiver on vitamin D/calcium intake and fortified nutrition. Start supplementation per clinician-directed pediatric dosing after review. Arrange pediatric endocrinology follow-up.",
    missing_information: [
      "Exact daily calcium and vitamin D intake",
      "25-OH vitamin D, calcium, phosphorus, alkaline phosphatase, and PTH results",
      "Radiograph findings",
      "Family history of skeletal or mineral metabolism disorders",
    ],
    safety_flags: [
      "Urgent evaluation if fracture, seizure, tetany, severe bone pain, or other symptoms of hypocalcemia occur",
    ],
  },
  "Glycogen storage disease type I": {
    subjective:
      "8-month-old with fasting intolerance characterized by sweating, shakiness, and irritability when feeds are delayed, especially overnight. Caregiver reports increasing abdominal distension. No vomiting reported.",
    objective:
      "Point-of-care glucose 48 mg/dL in clinic. Abdomen distended with liver edge palpated 4 cm below costal margin. Prior emergency department labs reportedly showed elevated lactate and triglycerides.",
    assessment:
      "Confirmed hypoglycemia with hepatomegaly and reported hyperlactatemia/hypertriglyceridemia. Pattern is concerning for suspected glycogen storage disease type I; diagnosis is not confirmed.",
    plan:
      "Treat hypoglycemia promptly per local protocol and avoid fasting. Provide emergency feeding precautions. Obtain metabolic evaluation including critical sample during hypoglycemia if safe, CMP, lactate, uric acid, triglycerides, liver studies, and genetic testing. Arrange urgent metabolic genetics and pediatric endocrinology consultation.",
    missing_information: [
      "Complete growth parameters and growth trend",
      "Critical sample labs during hypoglycemia",
      "Uric acid, liver enzyme, and complete metabolic panel results",
      "Genetic testing results",
      "Family history and consanguinity history",
    ],
    safety_flags: [
      "Glucose of 48 mg/dL is an urgent safety concern",
      "Risk of seizure, lethargy, or altered mental status with recurrent hypoglycemia",
    ],
  },
  "Neonatal gynecomastia": {
    subjective:
      "12-day-old newborn with bilateral swelling under the nipples and one episode of scant milky discharge. Caregiver denies fever, erythema, feeding difficulty, or decreased wet diapers.",
    objective:
      "Infant is afebrile and well appearing. Symmetric firm breast tissue beneath both areolae without erythema, tenderness, fluctuance, or purulent drainage.",
    assessment:
      "Presentation is most consistent with physiologic neonatal breast enlargement related to maternal hormone exposure. No confirmed findings of mastitis or abscess.",
    plan:
      "Reassure caregiver and advise avoiding squeezing or massaging the breast tissue. Monitor clinically for expected spontaneous improvement. Return promptly for fever, redness, warmth, tenderness, asymmetric swelling, or purulent drainage.",
    missing_information: [
      "Home temperature measurements",
      "Birth history",
      "Maternal medication or hormone exposure history",
      "Weight trend since birth",
    ],
    safety_flags: [
      "Fever, erythema, warmth, tenderness, fluctuance, or purulent drainage would require urgent evaluation for neonatal mastitis or abscess",
    ],
  },
  "Hypoglycemia with short stature": {
    subjective:
      "7-year-old with recurrent morning shakiness and pallor before breakfast, improving with juice. Caregiver reports longstanding short stature and poor linear growth. Occasional morning headaches. No seizures, vision changes, vomiting, chronic illness, or steroid use reported.",
    objective:
      "Height below the 1st percentile, weight at the 8th percentile, and growth velocity 3 cm/year. Fingerstick glucose 72 mg/dL after late breakfast.",
    assessment:
      "Symptoms suggest possible fasting hypoglycemia, though hypoglycemia was not documented during symptoms today. Significant short stature and poor growth velocity raise concern for endocrine etiologies such as growth hormone deficiency or adrenal insufficiency.",
    plan:
      "Advise glucose check during symptoms if available and provide hypoglycemia safety precautions. Obtain bone age, IGF-1, IGFBP-3, morning cortisol/ACTH as clinically appropriate, thyroid studies, CMP, CBC, ESR, celiac screening, and urinalysis. Refer to pediatric endocrinology. Seek urgent care for altered mental status, seizure, or persistent low glucose.",
    missing_information: [
      "Documented glucose during symptomatic episodes",
      "Mid-parental height",
      "Pubertal staging",
      "Bone age",
      "IGF-1, IGFBP-3, cortisol/ACTH, thyroid, and celiac screening results",
    ],
    safety_flags: [
      "Altered mental status, seizure, or persistent hypoglycemia requires urgent evaluation",
      "Morning headaches should be monitored for associated neurologic symptoms",
    ],
  },
  "PCOS with insulin resistance": {
    subjective:
      "16-year-old, four years post-menarche, with oligomenorrhea occurring every 2 to 3 months, acne, and increased terminal hair on upper lip and lower abdomen. Denies headaches, vision changes, nipple discharge, and sexual activity.",
    objective:
      "BMI at the 96th percentile. Mild acne, terminal hair on upper lip/lower abdomen, and acanthosis nigricans on neck. Blood pressure 124/78.",
    assessment:
      "Oligomenorrhea with clinical hyperandrogenism is suspicious for PCOS. Acanthosis nigricans and elevated BMI suggest insulin resistance. Other causes of hyperandrogenism and menstrual irregularity should be excluded.",
    plan:
      "Obtain pregnancy testing if clinically indicated, total/free testosterone, DHEAS, 17-hydroxyprogesterone, TSH, prolactin, A1c, fasting lipid panel, and liver enzymes. Counsel on nutrition, physical activity, and sleep. Discuss menstrual regulation and acne/hirsutism treatment options after lab review. Consider endocrinology or adolescent gynecology referral.",
    missing_information: [
      "Biochemical androgen evaluation",
      "TSH, prolactin, and 17-hydroxyprogesterone results",
      "A1c, lipid panel, and liver enzyme results",
      "Family history of diabetes or PCOS",
      "Medication and supplement history",
    ],
    safety_flags: [
      "Rapid virilization, severe hypertension, or markedly elevated androgen levels would require urgent evaluation",
    ],
  },
};
