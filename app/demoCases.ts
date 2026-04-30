export const demoCases = [
  {
    title: "Nutritional rickets",
    description:
      "Toddler with delayed walking, bowing of legs, low vitamin D intake, and exam findings concerning for nutritional rickets.",
    transcript: `Clinician: What concerns brought you in today?
Caregiver: My 18-month-old has bowed legs and seems slow to walk. He takes a few steps holding furniture but not independently.
Clinician: Tell me about his diet.
Caregiver: He drinks mostly almond milk and eats some cereal and fruit. He does not take vitamins.
Clinician: Any bone pain, swelling, or fractures?
Caregiver: No fractures. He seems uncomfortable when standing for long periods.
Clinician: Was he born full term?
Caregiver: Yes, full term with no NICU stay.
Clinician: How much sun exposure does he get?
Caregiver: Very little. We live in an apartment and he is usually indoors.
Clinician: On exam, I see bowing of both legs and mild widening at the wrists. Growth chart shows weight at the 25th percentile and length at the 10th percentile.`,
    soap: {
      subjective:
        "18-month-old with caregiver concern for bowed legs and delayed independent walking. Diet is primarily almond milk with limited vitamin supplementation and minimal sun exposure. No known fractures.",
      objective:
        "Exam notable for bilateral leg bowing and mild wrist widening. Weight 25th percentile; length 10th percentile.",
      assessment:
        "Findings are concerning for suspected nutritional rickets, likely related to inadequate vitamin D and calcium intake. Confirmatory labs and imaging are needed.",
      plan:
        "Obtain calcium, phosphorus, alkaline phosphatase, PTH, 25-OH vitamin D, and wrist/knee radiographs. Start vitamin D and calcium supplementation per pediatric dosing after clinician review. Counsel on nutrition and fortified milk options. Arrange pediatric endocrinology follow-up.",
      missing_information: [
        "Exact vitamin D and calcium intake",
        "Family history of bone disease",
        "Serum calcium, phosphorus, alkaline phosphatase, PTH, and 25-OH vitamin D",
        "Radiograph findings",
      ],
      safety_flags: [
        "Evaluate urgently if fracture, severe bone pain, seizure, or symptoms of hypocalcemia occur",
      ],
    },
  },
  {
    title: "Glycogen storage disease type I",
    description:
      "Infant with fasting intolerance, hepatomegaly, hypoglycemia, and labs suggestive of glycogen storage disease type I.",
    transcript: `Clinician: What have you noticed at home?
Caregiver: My 8-month-old becomes sweaty and shaky if feeds are delayed, especially overnight.
Clinician: How often is he feeding?
Caregiver: Every 3 hours during the day. If he sleeps longer than 5 hours, he wakes up very irritable.
Clinician: Any vomiting or illness?
Caregiver: No vomiting. He has a big belly that seems more noticeable lately.
Clinician: Any developmental concerns?
Caregiver: He is sitting with support but not crawling yet.
Clinician: In clinic, his point-of-care glucose is 48 mg/dL. His abdomen is distended with the liver edge palpated 4 cm below the costal margin. Prior labs from the emergency department showed elevated lactate and triglycerides.`,
    soap: {
      subjective:
        "8-month-old with fasting intolerance, diaphoresis, shakiness, irritability when feeds are delayed, and increasing abdominal distension. No vomiting reported.",
      objective:
        "Point-of-care glucose 48 mg/dL. Distended abdomen with hepatomegaly; liver edge palpated 4 cm below costal margin. Prior labs reportedly showed elevated lactate and triglycerides.",
      assessment:
        "Confirmed hypoglycemia with hepatomegaly and reported lactic acidosis/hypertriglyceridemia. Pattern is suspicious for glycogen storage disease type I; diagnosis not confirmed.",
      plan:
        "Treat hypoglycemia promptly per protocol. Avoid fasting. Arrange urgent metabolic genetics and pediatric endocrinology evaluation. Obtain critical sample during hypoglycemia if safe, CMP, lactate, uric acid, triglycerides, liver studies, and genetic testing. Provide emergency feeding plan and consider uncooked cornstarch only under specialist guidance.",
      missing_information: [
        "Complete growth parameters",
        "Critical sample labs during hypoglycemia",
        "Uric acid and liver enzyme results",
        "Genetic testing results",
        "Family history and consanguinity history",
      ],
      safety_flags: [
        "Glucose 48 mg/dL is an urgent safety concern",
        "Risk of seizures or altered mental status with recurrent hypoglycemia",
      ],
    },
  },
  {
    title: "Neonatal gynecomastia",
    description:
      "Newborn with breast tissue enlargement and no infectious signs, consistent with physiologic neonatal breast enlargement.",
    transcript: `Clinician: What did you notice about your newborn?
Caregiver: She is 12 days old and has swelling under both nipples. We were worried it might be infection.
Clinician: Is there redness, warmth, fever, or discharge?
Caregiver: No fever. The skin is not red. There was a tiny drop of milky fluid once.
Clinician: Is she feeding and urinating normally?
Caregiver: Yes, breastfeeding every 2 to 3 hours and making wet diapers.
Clinician: On exam, she is afebrile and well appearing. There is symmetric, firm breast tissue under both areolae without erythema, tenderness, fluctuance, or purulent drainage.`,
    soap: {
      subjective:
        "12-day-old newborn with bilateral nipple-area swelling and one episode of scant milky discharge. No fever, erythema, feeding difficulty, or decreased urine output reported.",
      objective:
        "Afebrile, well appearing infant. Symmetric firm breast tissue beneath both areolae without erythema, tenderness, fluctuance, or purulent drainage.",
      assessment:
        "Presentation is consistent with physiologic neonatal breast enlargement/gynecomastia related to maternal hormone exposure. No confirmed signs of mastitis or abscess.",
      plan:
        "Provide reassurance. Advise caregivers not to squeeze or massage the breast tissue. Monitor for resolution. Return promptly for fever, redness, warmth, tenderness, asymmetric swelling, or purulent drainage.",
      missing_information: [
        "Exact temperature measurement at home",
        "Birth history and maternal medication history",
        "Weight trend since birth",
      ],
      safety_flags: [
        "Fever, erythema, warmth, tenderness, fluctuance, or purulent drainage would require urgent evaluation for neonatal mastitis or abscess",
      ],
    },
  },
  {
    title: "Hypoglycemia with short stature",
    description:
      "School-age child with morning hypoglycemia symptoms, poor linear growth, and concern for endocrine causes.",
    transcript: `Clinician: What symptoms is your child having?
Caregiver: My 7-year-old gets shaky and pale in the mornings before breakfast. Juice helps within a few minutes.
Clinician: How is growth going?
Caregiver: He has always been small, but his pants fit for years and he is one of the shortest in class.
Clinician: Any headaches, vision changes, vomiting, or seizures?
Caregiver: No seizures or vision changes. Occasional morning headaches.
Clinician: Any chronic illness or steroid use?
Caregiver: No chronic illness and no steroid medicines.
Clinician: Today's height is below the 1st percentile and weight is at the 8th percentile. Growth velocity over the last year is 3 cm/year. Fingerstick glucose in clinic after a late breakfast is 72 mg/dL.`,
    soap: {
      subjective:
        "7-year-old with recurrent morning shakiness and pallor improved by juice, poor linear growth, and occasional morning headaches. No seizures, vision changes, vomiting, chronic illness, or steroid use reported.",
      objective:
        "Height below 1st percentile, weight 8th percentile, growth velocity 3 cm/year. Fingerstick glucose 72 mg/dL after late breakfast.",
      assessment:
        "History suggests possible fasting hypoglycemia with significant short stature and poor growth velocity. Endocrine etiologies such as growth hormone deficiency or adrenal insufficiency should be considered; hypoglycemia not confirmed during symptoms today.",
      plan:
        "Provide home hypoglycemia safety instructions and advise checking glucose during symptoms if available. Obtain bone age, IGF-1, IGFBP-3, morning cortisol/ACTH as clinically appropriate, thyroid studies, CMP, CBC, ESR, celiac screening, and urinalysis. Refer to pediatric endocrinology. Seek urgent care for altered mental status, seizure, or persistent low glucose.",
      missing_information: [
        "Documented glucose during morning symptoms",
        "Mid-parental height and pubertal staging",
        "Bone age",
        "IGF-1, IGFBP-3, cortisol/ACTH, thyroid studies, and celiac screening",
      ],
      safety_flags: [
        "Recurrent symptomatic hypoglycemia may become urgent if associated with altered mental status or seizure",
        "Morning headaches warrant monitoring for neurologic symptoms",
      ],
    },
  },
  {
    title: "PCOS with insulin resistance",
    description:
      "Adolescent with irregular menses, acne, hirsutism, acanthosis nigricans, and metabolic risk factors.",
    transcript: `Clinician: What brings you in today?
Patient: My periods are very irregular. I get one every 2 or 3 months.
Clinician: How old were you when periods started?
Patient: I was 12, and I am 16 now.
Clinician: Any acne or hair growth concerns?
Patient: I have acne and darker hair on my upper lip and lower abdomen.
Clinician: Any headaches, vision changes, or nipple discharge?
Patient: No.
Clinician: Any chance of pregnancy?
Patient: I have never been sexually active.
Clinician: On exam, BMI is at the 96th percentile. There is mild acne, terminal hair on the upper lip and lower abdomen, and acanthosis nigricans on the neck. Blood pressure is 124/78.`,
    soap: {
      subjective:
        "16-year-old, four years post-menarche, with oligomenorrhea occurring every 2 to 3 months, acne, and increased terminal hair on upper lip/lower abdomen. Denies headaches, vision changes, nipple discharge, and sexual activity.",
      objective:
        "BMI 96th percentile. Mild acne, terminal hair on upper lip and lower abdomen, and acanthosis nigricans on neck. Blood pressure 124/78.",
      assessment:
        "Oligomenorrhea with clinical hyperandrogenism is suspicious for PCOS. Acanthosis nigricans and elevated BMI suggest insulin resistance. Other causes of hyperandrogenism and menstrual irregularity need exclusion.",
      plan:
        "Obtain pregnancy test if clinically indicated, total/free testosterone, DHEAS, 17-hydroxyprogesterone, TSH, prolactin, A1c, fasting lipids, and liver enzymes. Counsel on nutrition, activity, and sleep. Discuss menstrual regulation and acne/hirsutism treatment options after lab review. Consider endocrinology or adolescent gynecology referral.",
      missing_information: [
        "Lab evaluation for hyperandrogenism and mimics",
        "A1c, lipid panel, and liver enzymes",
        "Family history of diabetes or PCOS",
        "Medication/supplement use",
      ],
      safety_flags: [
        "Rapid virilization, severe hypertension, or markedly elevated androgens would require urgent evaluation",
      ],
    },
  },
];
