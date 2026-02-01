import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native' 

// ใช้โลโก้เดิม
import logo from '@/assets/images/logo.png' 

const explore = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        {/* 🌟 Group โลโก้และชื่อร้านให้อยู่แถวเดียวกัน และจัดกลาง */}
        <View style={styles.titleRow}>
          <Image 
            source={logo} 
            style={styles.logo} 
            resizeMode="contain" 
          />
          <Text style={styles.title}>Sweet Scoop</Text>
        </View>
        <Text style={styles.subtitle}>เมนูไอศกรีมยอดนิยมประจำวันนี้</Text>
      </View>

      <View style={styles.menuContainer}>
        {/* Chocolate (ช็อกโกแลต) */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#F0E68C' }]}>
            <Text style={styles.icon}>🍫</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>ช็อกโกแลตเข้มข้น</Text>
            <Text style={styles.itemDescription}>รสชาติเข้มข้นจากโกโก้พรีเมียม</Text>
            <Text style={styles.itemPrice}>฿49 / สกู๊ป</Text>
          </View>
        </TouchableOpacity>

        {/* Strawberry (สตรอว์เบอร์รี) */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#FFC0CB' }]}>
            <Text style={styles.icon}>🍓</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สตรอว์เบอร์รีพาสเทล</Text>
            <Text style={styles.itemDescription}>เปรี้ยวหวานลงตัว พร้อมเนื้อสตรอว์เบอร์รี</Text>
            <Text style={styles.itemPrice}>฿55 / สกู๊ป</Text>
          </View>
        </TouchableOpacity>

        {/* Vanilla (วานิลลา) */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#FAFAD2' }]}>
            <Text style={styles.icon}>🥛</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>วานิลลาคลาสสิก</Text>
            <Text style={styles.itemDescription}>กลิ่นหอมวานิลลาแท้ๆ นุ่มละมุนลิ้น</Text>
            <Text style={styles.itemPrice}>฿45 / สกู๊ป</Text>
          </View>
        </TouchableOpacity>

        {/* Mint Chocolate Chip (มิ้นต์ ช็อก ชิพ) */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#98FB98' }]}>
            <Text style={styles.icon}>🌿</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>มิ้นต์ ช็อกโกแลต ชิพ</Text>
            <Text style={styles.itemDescription}>เย็นสดชื่น ผสมช็อกโกแลตชิพกรุบกรอบ</Text>
            <Text style={styles.itemPrice}>฿59 / สกู๊ป</Text>
          </View>
        </TouchableOpacity>
        
      </View>
    </ScrollView>
  )
}

export default explore

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F8FF', // ฟ้าอ่อนพาสเทล
  },
  header: {
    backgroundColor: '#FFB6C1', // ชมพูอ่อนพาสเทล
    padding: 20, 
    paddingTop: 60, // เพิ่ม padding ด้านบนมากขึ้น
    // 🌟 จัดเนื้อหาใน Header ให้อยู่ตรงกลาง
    alignItems: 'center', 
    // เพิ่มความโค้งมนส่วน Header
    borderBottomLeftRadius: 50, // โค้งมนมากขึ้น
    borderBottomRightRadius: 50, // โค้งมนมากขึ้น
    marginBottom: 25, // เว้นระยะห่างด้านล่าง
    // เพิ่มเงาที่ดูพรีเมียม
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 12,
  },
  titleRow: {
    // จัดโลโก้และชื่อร้านให้อยู่แถวเดียวกัน
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10, // เพิ่มระยะห่างกับ subtitle
    justifyContent: 'center', // 🌟 จัดกลางในแนวนอน
    width: '100%', // ให้แน่ใจว่าใช้พื้นที่เต็มความกว้าง
  },
  logo: {
    width: 50, // 🍦 ขนาดโลโก้ใหญ่ขึ้นเล็กน้อย
    height: 50, 
    marginRight: 15, // เว้นระยะห่าง
    borderRadius: 25, 
    borderWidth: 3, // เพิ่มขอบหนาขึ้น
    borderColor: '#FFF',
    // เพิ่มเงาเล็กน้อยให้โลโก้
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  title: {
    fontSize: 36, // 🌟 ขนาดใหญ่ขึ้น
    fontWeight: '900', // ตัวหนามากๆ
    color: '#800080', 
    // เพิ่มเงาข้อความให้ดูมีมิติ
    textShadowColor: 'rgba(255, 255, 255, 0.7)', 
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 3,
  },
  subtitle: {
    fontSize: 18, 
    color: '#191970', 
    fontWeight: '600',
    textAlign: 'center', // จัดกลาง
    paddingHorizontal: 20,
    marginBottom: 5,
  },
  menuContainer: {
    paddingHorizontal: 15,
  },
  menuCard: {
    backgroundColor: '#FFF',
    borderRadius: 20, 
    padding: 18, 
    marginBottom: 15,
    flexDirection: 'row',
    // เงาที่ดูนูน สวยงาม
    shadowColor: '#B0C4DE', 
    shadowOffset: {
      width: 0,
      height: 5, 
    },
    shadowOpacity: 0.4,
    shadowRadius: 6.27,
    elevation: 10,
    borderWidth: 1, 
    borderColor: '#FFF0F5', 
  },
  iconContainer: {
    width: 75, 
    height: 75, 
    borderRadius: 18, 
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  icon: {
    fontSize: 40,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: 20,
    fontWeight: '800', 
    color: '#4B0082', 
    marginBottom: 2,
  },
  itemDescription: {
    fontSize: 13,
    color: '#6A5ACD', 
    marginBottom: 2,
  },
  itemPrice: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FF69B4', 
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.1)', 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
})