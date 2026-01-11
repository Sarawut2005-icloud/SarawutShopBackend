import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop()
  description: string;

  @Prop()
  category: string; // CPU, GPU, Mainboard, RAM, SSD, PSU, Case, Cooling

  @Prop()
  image: string;

  // ✅ อัลบั้มรูปภาพเพิ่มเติม
  @Prop([String])
  gallery: string[];

  @Prop([String])
  colors: string[];

  @Prop()
  brand: string;

  // ==========================================
  // 📦 SECTION: STOCK & INVENTORY (เพิ่มความสมจริง)
  // ==========================================
  @Prop({ default: 10 }) // เริ่มต้นให้มี 10 ชิ้น
  stock: number; 

  @Prop({ default: 0 })  // เริ่มต้นยังไม่มีใครซื้อ
  sold: number;

  // ==========================================
  // 🧠 SECTION 1: สมองคอมพิวเตอร์ (CPU & Processor)
  // ==========================================
  @Prop()
  socket: string;          // เช่น LGA1700, AM5 (ใช้เช็คว่าใส่บอร์ดได้ไหม)
  
  @Prop()
  cpuSeries: string;       // เช่น Core i9, Ryzen 9
  
  @Prop()
  coresThreads: string;    // เช่น 24 Cores / 32 Threads
  
  @Prop()
  baseClock: string;       // ความเร็วเริ่มต้น เช่น 3.2 GHz
  
  @Prop()
  boostClock: string;      // ความเร็วสูงสุด เช่น 6.0 GHz

  @Prop()
  cache: string;           // เช่น 36MB L3 Cache

  // ==========================================
  // 🎮 SECTION 2: การ์ดจอ (GPU / Graphic Card)
  // ==========================================
  @Prop()
  gpuSeries: string;       // เช่น RTX 40 Series, Radeon RX 7000
  
  @Prop()
  gpuModel: string;        // เช่น RTX 4090, RX 7900 XTX
  
  @Prop()
  vram: string;            // เช่น 24GB GDDR6X
  
  @Prop()
  busWidth: string;        // เช่น 384-bit
  
  @Prop()
  cudaCores: number;       // เช่น 16384 (สำหรับ NVIDIA)

  // ==========================================
  // 🔌 SECTION 3: เมนบอร์ด & หน่วยความจำ (Mainboard & RAM)
  // ==========================================
  @Prop()
  chipset: string;         // เช่น Z790, B650
  
  @Prop()
  formFactor: string;      // เช่น E-ATX, ATX, Micro-ATX, ITX (ใช้เช็คว่าลงเคสได้ไหม)
  
  @Prop()
  memoryType: string;      // เช่น DDR5, DDR4
  
  @Prop()
  memorySlot: number;      // จำนวนช่องเสียบแรม เช่น 4 Slots
  
  @Prop()
  maxCapacity: string;     // เช่น 128GB

  // ==========================================
  // 📦 SECTION 4: เคส (PC Case & Dimension)
  // ==========================================
  @Prop()
  caseType: string;        // เช่น Full Tower, Mid Tower, Mini ITX
  
  @Prop()
  maxGpuLength: string;    // ใส่การ์ดจอได้ยาวสุดกี่ mm (สำคัญมาก!)
  
  @Prop()
  maxCpuCoolerHeight: string; // ใส่ซิงค์ลมได้สูงกี่ mm
  
  @Prop()
  radiatorSupport: string; // รองรับหม้อน้ำกี่ mm (เช่น 360mm Top, 420mm Front)

  // ==========================================
  // 🔋 SECTION 5: พลังงาน & ความร้อน (PSU & Cooling)
  // ==========================================
  @Prop()
  wattage: string;         // เช่น 1000W, 850W
  
  @Prop()
  efficiencyRating: string; // เช่น 80 Plus Gold, Platinum
  
  @Prop()
  powerRequirement: string; // กำลังไฟที่แนะนำสำหรับสินค้านี้ (เช่น 850W สำหรับ RTX 4090)

  // ==========================================
  // 🎖️ SECTION 6: การรับประกัน & อื่นๆ
  // ==========================================
  @Prop()
  warranty: string;        // เช่น 3 Years
  
  @Prop({ default: 0 })
  points: number;          // แต้มอาคมสำหรับระบบ Gacha
}

export const ProductSchema = SchemaFactory.createForClass(Product);