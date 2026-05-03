const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'child_growth_secret_2024';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
    console.log('✅ MongoDB connected successfully (Local Memory Server)');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err);
  }
};
connectDB();

// User Schema & Model
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

// Auth Middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'غير مصرح' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'توكن غير صالح' });
  }
};

// POST /api/auth/register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'البريد الإلكتروني مسجل بالفعل' });
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed });
    await user.save();
    const token = jwt.sign({ id: user._id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: 'خطأ في إنشاء الحساب', error: error.message });
  }
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' });
    const token = jwt.sign({ id: user._id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: 'خطأ في تسجيل الدخول', error: error.message });
  }
});

// PUT /api/auth/profile
app.put('/api/auth/profile', authMiddleware, async (req, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.user.id;

    // Check if new email is already taken by someone else
    const existing = await User.findOne({ email, _id: { $ne: userId } });
    if (existing) return res.status(400).json({ message: 'البريد الإلكتروني مستخدم بالفعل' });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, email },
      { new: true, runValidators: true }
    );

    if (!updatedUser) return res.status(404).json({ message: 'المستخدم غير موجود' });

    // Generate new token with updated details
    const token = jwt.sign({ id: updatedUser._id, email: updatedUser.email, name: updatedUser.name }, JWT_SECRET, { expiresIn: '7d' });
    
    res.json({ token, user: { id: updatedUser._id, name: updatedUser.name, email: updatedUser.email } });
  } catch (error) {
    res.status(500).json({ message: 'خطأ في تحديث البيانات', error: error.message });
  }
});

// Baby Schema & Model
const babySchema = new mongoose.Schema({
  name: { type: String, required: true },
  birthDate: { type: Date, required: true },
  gender: { type: String, required: true, enum: ['male', 'female'] },
  userEmail: { type: String, required: true, index: true },
  fatherHeight: { type: Number, required: true },
  motherHeight: { type: Number, required: true },
  geneticHeightIssues: { type: Boolean, default: false },
  thyroidIssues: { type: Boolean, default: false },
  syndrome: { type: String, enum: ['none', 'down_syndrome', 'other'], default: 'none' },
  healthStatus: { type: String, default: 'جيد' }, // جيد, يحتاج متابعة, خطر
  vaccinations: [{
    name: String,
    dateTaken: Date,
    isTaken: { type: Boolean, default: false },
    expectedAgeMonths: { type: Number, default: 0 }
  }]
}, { timestamps: true });

const Baby = mongoose.model('Baby', babySchema);

// Measurement Schema & Model
const measurementSchema = new mongoose.Schema({
  babyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Baby', required: true },
  date: { type: Date, default: Date.now },
  ageMonths: { type: Number, required: true },
  weight: { type: Number, required: true },
  height: { type: Number, required: true },
  mealsPerDay: { type: Number, default: 0 },
  breastfeedingsPerDay: { type: Number, default: 0 },
  bmi: { type: Number },
  status: { type: String }, // e.g. "طبيعي", "نقص وزن", "سمنة", "تقزم"
  notes: { type: String },
  advice: { type: String } // Medical/Nutrition advice generated
}, { timestamps: true });

const Measurement = mongoose.model('Measurement', measurementSchema);

// Helper function to calculate BMI, Status, and Advice
const calculateGrowthStatus = (weightInput, heightInput, ageMonths, baby = {}, nutrition = {}) => {
  const weight = Number(weightInput);
  const height = Number(heightInput);
  const heightM = height / 100;
  const bmi = heightM > 0 ? weight / (heightM * heightM) : 0;
  let status = "طبيعي";
  let healthStatus = "جيد";
  let notes = "معدل النمو طبيعي، استمر على التغذية الصحية.";
  let advice = [];

  if (bmi < 14) {
    status = "نقص وزن";
    healthStatus = "يحتاج متابعة";
    notes = "تحذير: يعاني الطفل من نقص في الوزن. يُنصح بزيادة السعرات الحرارية الصحية واستشارة طبيب تغذية.";
  } else if (bmi > 18) {
    status = "سمنة";
    healthStatus = "يحتاج متابعة";
    notes = "تحذير: وزن الطفل زائد. يُنصح بزيادة النشاط البدني وتقليل السكريات.";
  }

  // Stunting check with genetic context
  const expectedHeight = 50 + (ageMonths * 2); 
  if (height < expectedHeight - 10) {
    status = "تقزم";
    healthStatus = "خطر";
    
    // Check genetic context
    if (baby.geneticHeightIssues) {
      notes = "طول الطفل أقل من المعدل، ولكن نظراً لوجود تاريخ وراثي لقصر القامة، قد يكون هذا طبيعياً لعائلته. يرجى المتابعة مع الطبيب.";
    } else {
      notes = "تحذير: طول الطفل أقل من المعدل الطبيعي بكثير. يجب استشارة طبيب أطفال فورا للتحقق من هرمون النمو.";
    }
  }

  // Medical History Advice
  if (baby.thyroidIssues) {
    advice.push("يجب استشارة طبيب أطفال وإجراء تحليل TSH للغدة الدرقية نظراً لوجود تاريخ مرضي بالغدة.");
  }
  if (baby.syndrome === 'down_syndrome') {
    advice.push("يجب استخدام منحنيات النمو الخاصة بمتلازمة داون ومتابعة التطور الحركي والذهني مع أخصائي.");
  }

  // Nutrition Advice
  if (nutrition.breastfeedingsPerDay !== undefined || nutrition.mealsPerDay !== undefined) {
    const feeds = Number(nutrition.breastfeedingsPerDay) || 0;
    const meals = Number(nutrition.mealsPerDay) || 0;
    
    if (ageMonths < 6 && feeds < 8 && feeds > 0) {
      advice.push("يُنصح بزيادة عدد الرضعات لتصل إلى 8-12 رضعة يومياً لضمان النمو السليم.");
    } else if (ageMonths >= 6 && ageMonths < 12 && meals < 2) {
      advice.push("الطفل في مرحلة إدخال الطعام الصلب، يُنصح بتقديم 2-3 وجبات مهروسة يومياً بالإضافة للرضاعة.");
    } else if (ageMonths >= 12 && meals < 3) {
      advice.push("يحتاج الطفل في هذا العمر إلى 3 وجبات رئيسية ووجبتين خفيفتين يومياً.");
    }
  }

  const finalBmi = isNaN(bmi) || !isFinite(bmi) ? 0 : parseFloat(bmi.toFixed(2));
  return { bmi: finalBmi, status, healthStatus, notes, advice: advice.join(" | ") };
};

// API Endpoints

// GET all babies for user
app.get('/api/babies/:userEmail', async (req, res) => {
  try {
    const { userEmail } = req.params;
    const babies = await Baby.find({ userEmail }).sort({ createdAt: -1 });
    
    // Also fetch latest measurements for these babies
    const babiesWithData = await Promise.all(babies.map(async (baby) => {
      const latestMeasurement = await Measurement.findOne({ babyId: baby._id }).sort({ date: -1 });
      return {
        ...baby.toObject(),
        latestMeasurement
      };
    }));

    res.status(200).json(babiesWithData);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching records', error: error.message });
  }
});

// GET single baby by ID
app.get('/api/babies/single/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const baby = await Baby.findById(id);
    if (!baby) return res.status(404).json({ message: 'Baby not found' });
    res.status(200).json(baby);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching baby', error: error.message });
  }
});

// POST new baby
app.post('/api/babies', async (req, res) => {
  try {
    const { name, birthDate, gender, userEmail, initialWeight, initialHeight, fatherHeight, motherHeight, geneticHeightIssues, thyroidIssues, syndrome, mealsPerDay, breastfeedingsPerDay } = req.body;
    
    // Default vaccinations with expected age in months
    const defaultVaccinations = [
      { name: 'الدرن (BCG)', isTaken: false, expectedAgeMonths: 0 },
      { name: 'الكبدي ب (جرعة الولادة)', isTaken: false, expectedAgeMonths: 0 },
      { name: 'شلل الأطفال (الجرعة الأولى)', isTaken: false, expectedAgeMonths: 2 },
      { name: 'الخماسي (الجرعة الأولى)', isTaken: false, expectedAgeMonths: 2 },
      { name: 'شلل الأطفال والخماسي (الجرعة الثانية)', isTaken: false, expectedAgeMonths: 4 },
      { name: 'شلل الأطفال والخماسي (الجرعة الثالثة)', isTaken: false, expectedAgeMonths: 6 },
      { name: 'الحصبة والنكاف والحصبة الألمانية (MMR)', isTaken: false, expectedAgeMonths: 12 },
      { name: 'الجرعة المنشطة الأولى (شلل أطفال وثلاثي)', isTaken: false, expectedAgeMonths: 18 }
    ];

    const newBaby = new Baby({
      name, birthDate, gender, userEmail, fatherHeight, motherHeight, geneticHeightIssues, thyroidIssues, syndrome, vaccinations: defaultVaccinations
    });
    const savedBaby = await newBaby.save();

    // Create initial measurement if provided
    if (initialWeight && initialHeight) {
      const birth = new Date(birthDate);
      const now = new Date();
      const ageMonths = Math.floor((now - birth) / (1000 * 60 * 60 * 24 * 30.44));
      
      const { bmi, status, healthStatus, notes, advice } = calculateGrowthStatus(initialWeight, initialHeight, ageMonths, savedBaby, { mealsPerDay, breastfeedingsPerDay });
      
      savedBaby.healthStatus = healthStatus;
      await savedBaby.save();

      const newMeasurement = new Measurement({
        babyId: savedBaby._id,
        ageMonths,
        weight: initialWeight,
        height: initialHeight,
        mealsPerDay: mealsPerDay || 0,
        breastfeedingsPerDay: breastfeedingsPerDay || 0,
        bmi,
        status,
        notes,
        advice
      });
      await newMeasurement.save();
    }

    res.status(201).json(savedBaby);
  } catch (error) {
    console.error('❌ Error creating baby:', error);
    res.status(500).json({ message: 'Error creating record', error: error.message });
  }
});

// DELETE baby
app.delete('/api/babies/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Measurement.deleteMany({ babyId: id });
    const deletedBaby = await Baby.findByIdAndDelete(id);
    
    if (!deletedBaby) return res.status(404).json({ message: 'Baby profile not found' });
    res.status(200).json({ message: 'Profile deleted successfully', id });
  } catch (error) {
    console.error('❌ Error deleting baby:', error);
    res.status(500).json({ message: 'Error deleting record', error: error.message });
  }
});

// GET measurements for a baby
app.get('/api/measurements/:babyId', async (req, res) => {
  try {
    const { babyId } = req.params;
    const measurements = await Measurement.find({ babyId }).sort({ date: 1 });
    res.status(200).json(measurements);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching measurements', error: error.message });
  }
});

// POST new measurement
app.post('/api/measurements', async (req, res) => {
  try {
    const { babyId, weight, height, date, mealsPerDay, breastfeedingsPerDay } = req.body;
    const baby = await Baby.findById(babyId);
    if (!baby) return res.status(404).json({ message: 'Baby not found' });

    const measureDate = date ? new Date(date) : new Date();
    const birth = new Date(baby.birthDate);
    const ageMonths = Math.floor((measureDate - birth) / (1000 * 60 * 60 * 24 * 30.44));

    const { bmi, status, healthStatus, notes, advice } = calculateGrowthStatus(weight, height, ageMonths, baby, { mealsPerDay, breastfeedingsPerDay });

    const newMeasurement = new Measurement({
      babyId, date: measureDate, ageMonths, weight, height, mealsPerDay, breastfeedingsPerDay, bmi, status, notes, advice
    });
    await newMeasurement.save();

    baby.healthStatus = healthStatus;
    await baby.save();

    res.status(201).json(newMeasurement);
  } catch (error) {
    res.status(500).json({ message: 'Error adding measurement', error: error.message });
  }
});

// PUT update vaccinations
app.put('/api/babies/:id/vaccinations', async (req, res) => {
  try {
    const { id } = req.params;
    const { vaccinations } = req.body;
    
    const baby = await Baby.findByIdAndUpdate(
      id, 
      { vaccinations }, 
      { new: true }
    );
    res.status(200).json(baby);
  } catch (error) {
    res.status(500).json({ message: 'Error updating vaccinations', error: error.message });
  }
});

// Start Server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
