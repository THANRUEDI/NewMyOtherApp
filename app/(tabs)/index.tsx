import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { ImageBackground } from 'expo-image' // ใช้ตัวเดิม
import bgCafe from "@/assets/images/cafe.jpg" // ☕️ ใช้รูปคาเฟ่เดิม

const index = () => {
  return (
    <View style={styles.container}>
      <ImageBackground 
        source={bgCafe} // ใช้รูปคาเฟ่เดิม
        style={styles.imgBackground}
        resizeMode="cover"
      >
        {/* เพิ่ม Overlay สีโปร่งแสงอ่อนๆ เพื่อให้เข้ากับธีมพาสเทล */}
        <View style={styles.overlay} /> 

        {/* จัดกลุ่มข้อความและปุ่มให้อยู่ตรงกลาง */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Sweet Scoop</Text> {/* 🍦 เปลี่ยนชื่อร้าน */}
          <Text style={styles.subtitle}>
            Find your perfect flavor and sweeten your day!
          </Text>

          {/* เพิ่มปุ่มกด */}
          <TouchableOpacity style={styles.button} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Order Now</Text>
          </TouchableOpacity>
        </View>

      </ImageBackground>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imgBackground: {
    flex: 1, // ให้รูปเต็มจอ
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  overlay: {
    // สร้าง View ให้ซ้อนทับเต็มพื้นที่
    ...StyleSheet.absoluteFillObject, 
    // สีขาวโปร่งแสง 30% เพื่อทำให้ภาพคาเฟ่ดูสว่างและซอฟต์ลงแบบพาสเทล
    backgroundColor: 'rgba(255, 255, 255, 0.3)', 
  },
  contentContainer: {
    // Container นี้จะลอยอยู่เหนือ overlay
    alignItems: 'center',
    paddingHorizontal: 20, 
  },
  title: { 
    // สีชมพูเข้ม (Hot Pink) ให้ความรู้สึกหวาน
    color: '#FF69B4',
    fontSize: 50,
    fontWeight: '900', // ตัวหนามากๆ
    textAlign: 'center',
    marginBottom: 15, 
    // เพิ่มเงาข้อความให้ดูมีมิติ
    textShadowColor: 'rgba(0, 0, 0, 0.2)', 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    // สีม่วงพาสเทล (Light Purple)
    color: '#E0B0FF',
    fontSize: 20,
    textAlign: 'center',
    opacity: 1, // ให้ข้อความเด่นชัด
    marginBottom: 40, 
    fontWeight: '600',
  },
  button: {
    // สีเขียวมิ้นต์ (Mint Green) สดใสแบบไอศกรีม
    backgroundColor: '#98FB98', 
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30, // โค้งมน
    // สร้างเงาให้ปุ่มดูนูนขึ้น
    shadowColor: "#4682B4", // เงาสีฟ้าอมเทา
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 7.49,
    elevation: 12,
    borderWidth: 2, // เพิ่มขอบ
    borderColor: '#FFF0F5', // ขอบสีขาวอมชมพู
  },
  buttonText: {
    // ตัวอักษรสีน้ำเงินเข้ม (Midnight Blue) เพื่อตัดกับสีมิ้นต์
    color: '#191970', 
    fontSize: 18,
    fontWeight: '800', 
    letterSpacing: 1.2, // เพิ่มระยะห่างตัวอักษรเล็กน้อย
  }
})