import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; // 1. ✅ อย่าลืม Import ตัวนี้

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // เปิด CORS เพื่อให้ Frontend (Port 3000) คุยกับ Backend ได้
  app.enableCors(); 

  // 2. ✅ เพิ่มบรรทัดนี้เพื่อให้ DTO และ Validation ทำงาน
  app.useGlobalPipes(new ValidationPipe({
    transform: true, // ช่วยแปลงค่าให้อัตโนมัติ (เช่น "500" -> 500)
    whitelist: true, // ตัดข้อมูลขยะที่ไม่ได้อยู่ใน DTO ทิ้งไป
    forbidNonWhitelisted: true, // (Optional) ถ้าส่งค่าแปลกปลอมมา ให้ Error เลย
  }));
  
  // รันที่ Port 3001 (เพื่อไม่ให้ชนกับ Frontend)
  await app.listen(3001); 
}
bootstrap();