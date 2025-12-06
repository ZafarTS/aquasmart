import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileScreen() {
  const [notifications, setNotifications] = React.useState(true);
  const [autoIrrigation, setAutoIrrigation] = React.useState(true);
  const [weatherAlerts, setWeatherAlerts] = React.useState(true);

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#0D7C66', '#41B8A6']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👨‍🌾</Text>
          </View>
          <Text style={styles.profileName}>Fermer xo'jaligi #247</Text>
          <Text style={styles.profileEmail}>info@aquasmartuz.uz</Text>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Summary */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>8.5</Text>
            <Text style={styles.statLabel}>gektar</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>127</Text>
            <Text style={styles.statLabel}>kun</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>48k</Text>
            <Text style={styles.statLabel}>tejaldi</Text>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sozlamalar</Text>
          <SettingItem
            icon="🔔"
            label="Bildirishnomalar"
            hasSwitch={true}
            value={notifications}
            onValueChange={setNotifications}
          />
          <SettingItem
            icon="💧"
            label="Avtomatik sug'orish"
            hasSwitch={true}
            value={autoIrrigation}
            onValueChange={setAutoIrrigation}
          />
          <SettingItem
            icon="🌤️"
            label="Ob-havo ogohlantirishlari"
            hasSwitch={true}
            value={weatherAlerts}
            onValueChange={setWeatherAlerts}
          />
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hisob</Text>
          <SettingItem
            icon="👤"
            label="Profil ma'lumotlari"
            hasArrow={true}
          />
          <SettingItem
            icon="🏢"
            label="Xo'jalik ma'lumotlari"
            hasArrow={true}
          />
          <SettingItem
            icon="💳"
            label="To'lov usullari"
            hasArrow={true}
          />
          <SettingItem
            icon="📜"
            label="Obuna rejasi"
            badge="Premium"
            hasArrow={true}
          />
        </View>

        {/* System Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tizim</Text>
          <SettingItem
            icon="🌐"
            label="Til"
            subtitle="O'zbek tili"
            hasArrow={true}
          />
          <SettingItem
            icon="🎨"
            label="Mavzu"
            subtitle="Ochiq"
            hasArrow={true}
          />
          <SettingItem
            icon="📱"
            label="Datchiklar sozlamalari"
            hasArrow={true}
          />
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Yordam</Text>
          <SettingItem
            icon="📚"
            label="Qo'llanma"
            hasArrow={true}
          />
          <SettingItem
            icon="💬"
            label="Qo'llab-quvvatlash"
            hasArrow={true}
          />
          <SettingItem
            icon="⭐"
            label="Ilovani baholash"
            hasArrow={true}
          />
          <SettingItem
            icon="ℹ️"
            label="Ilova haqida"
            subtitle="Versiya 1.0.0"
            hasArrow={true}
          />
        </View>

        {/* Team Section */}
        <View style={styles.teamSection}>
          <Text style={styles.teamTitle}>Loyiha jamoasi</Text>
          <View style={styles.teamCard}>
            <Text style={styles.teamHeader}>Toshkent kimyo-texnologiya instituti</Text>
            <View style={styles.teamMembers}>
              <TeamMember
                name="Quvonchbek Abduraimov"
                role="Loyiha rahbari, FullStack dasturchi"
              />
              <TeamMember
                name="Nuritdinov Zikriddin"
                role="FullStack dasturchi, OS muhandisi"
              />
              <TeamMember
                name="Yembergenova Feruza"
                role="Backend dasturchi"
              />
            </View>
            <TouchableOpacity style={styles.contactButton}>
              <Text style={styles.contactIcon}>📱</Text>
              <Text style={styles.contactText}>Telegram: @zikridinnuridinov</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>Chiqish</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

// Setting Item Component
const SettingItem = ({
  icon,
  label,
  subtitle,
  badge,
  hasSwitch,
  value,
  onValueChange,
  hasArrow,
}) => {
  return (
    <TouchableOpacity
      style={styles.settingItem}
      activeOpacity={hasSwitch ? 1 : 0.7}
    >
      <View style={styles.settingLeft}>
        <View style={styles.settingIcon}>
          <Text style={styles.settingEmoji}>{icon}</Text>
        </View>
        <View style={styles.settingTexts}>
          <View style={styles.settingLabelRow}>
            <Text style={styles.settingLabel}>{label}</Text>
            {badge && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            )}
          </View>
          {subtitle && (
            <Text style={styles.settingSubtitle}>{subtitle}</Text>
          )}
        </View>
      </View>
      {hasSwitch && (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#E8F6F4', true: '#41B8A6' }}
          thumbColor={value ? '#0D7C66' : '#8FA8A3'}
        />
      )}
      {hasArrow && (
        <Text style={styles.arrow}>›</Text>
      )}
    </TouchableOpacity>
  );
};

// Team Member Component
const TeamMember = ({ name, role }) => {
  return (
    <View style={styles.teamMember}>
      <View style={styles.memberDot} />
      <View style={styles.memberInfo}>
        <Text style={styles.memberName}>{name}</Text>
        <Text style={styles.memberRole}>{role}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FFFE',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 100,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileCard: {
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 40,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  content: {
    flex: 1,
    marginTop: -70,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 24,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0D7C66',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#5A7373',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E8F6F4',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A3A3A',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#E8F6F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingEmoji: {
    fontSize: 20,
  },
  settingTexts: {
    flex: 1,
  },
  settingLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A3A3A',
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#5A7373',
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#F2C94C',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1A3A3A',
  },
  arrow: {
    fontSize: 24,
    color: '#8FA8A3',
    marginLeft: 12,
  },
  teamSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  teamTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A3A3A',
    marginBottom: 12,
  },
  teamCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  teamHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0D7C66',
    marginBottom: 16,
    textAlign: 'center',
  },
  teamMembers: {
    marginBottom: 16,
  },
  teamMember: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  memberDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0D7C66',
    marginTop: 6,
    marginRight: 12,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A3A3A',
    marginBottom: 2,
  },
  memberRole: {
    fontSize: 12,
    color: '#5A7373',
    lineHeight: 16,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F6F4',
    padding: 12,
    borderRadius: 10,
  },
  contactIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  contactText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0D7C66',
  },
  logoutButton: {
    marginHorizontal: 20,
    backgroundColor: '#FFF4E6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#CC5500',
  },
});
