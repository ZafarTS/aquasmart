import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function StatisticsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const periods = [
    { id: 'day', label: 'Kun' },
    { id: 'week', label: 'Hafta' },
    { id: 'month', label: 'Oy' },
    { id: 'year', label: 'Yil' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#0D7C66', '#41B8A6']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.headerTitle}>Statistika va hisobotlar</Text>
        <Text style={styles.headerSubtitle}>
          Suv tejash natijalari va tahlil
        </Text>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.id}
              style={[
                styles.periodButton,
                selectedPeriod === period.id && styles.periodButtonActive,
              ]}
              onPress={() => setSelectedPeriod(period.id)}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedPeriod === period.id && styles.periodTextActive,
                ]}
              >
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryGrid}>
          <SummaryCard
            icon="💧"
            value="48,250"
            unit="litr"
            label="Jami tejaldi"
            trend="+12%"
            trendUp={true}
            color="#0D7C66"
          />
          <SummaryCard
            icon="💰"
            value="385"
            unit="ming so'm"
            label="Pul tejaldi"
            trend="+8%"
            trendUp={true}
            color="#F2C94C"
          />
        </View>

        {/* Chart Placeholder */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Suv sarfi dinamikasi</Text>
            <TouchableOpacity>
              <Text style={styles.chartLink}>Batafsil</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.chartArea}>
            {/* Simple Bar Chart */}
            <View style={styles.barsContainer}>
              <ChartBar label="Du" height={60} color="#0D7C66" />
              <ChartBar label="Se" height={75} color="#41B8A6" />
              <ChartBar label="Ch" height={55} color="#0D7C66" />
              <ChartBar label="Pa" height={85} color="#41B8A6" />
              <ChartBar label="Ju" height={70} color="#0D7C66" />
              <ChartBar label="Sh" height={45} color="#FF8C00" />
              <ChartBar label="Ya" height={40} color="#FF8C00" />
            </View>
          </View>
          <Text style={styles.chartLegend}>
            Kunlik suv sarfi (ming litr)
          </Text>
        </View>

        {/* Efficiency Metrics */}
        <View style={styles.metricsSection}>
          <Text style={styles.sectionTitle}>Samaradorlik ko'rsatkichlari</Text>
          <MetricRow
            icon="📊"
            label="O'rtacha samaradorlik"
            value="87%"
            subtext="Maqsad: 85%"
            color="#0D7C66"
            progress={0.87}
          />
          <MetricRow
            icon="⏱️"
            label="Sug'orish vaqti tejaldi"
            value="24 soat"
            subtext="Haftalik"
            color="#2D9CDB"
            progress={0.65}
          />
          <MetricRow
            icon="🌱"
            label="Hosildorlik o'sishi"
            value="+18%"
            subtext="O'tgan yilga nisbatan"
            color="#27AE60"
            progress={0.72}
          />
        </View>

        {/* Field Comparison */}
        <View style={styles.comparisonSection}>
          <Text style={styles.sectionTitle}>Dalalar taqqoslash</Text>
          <FieldComparison
            name="1-dala"
            area="2.5 gektar"
            saved="12,450 l"
            efficiency="92%"
            rank={1}
          />
          <FieldComparison
            name="2-dala"
            area="3.2 gektar"
            saved="15,200 l"
            efficiency="88%"
            rank={2}
          />
          <FieldComparison
            name="3-dala"
            area="2.8 gektar"
            saved="11,800 l"
            efficiency="85%"
            rank={3}
          />
          <FieldComparison
            name="4-dala"
            area="4.0 gektar"
            saved="8,800 l"
            efficiency="78%"
            rank={4}
          />
        </View>

        {/* Export Options */}
        <View style={styles.exportSection}>
          <Text style={styles.sectionTitle}>Hisobot yuklash</Text>
          <TouchableOpacity style={styles.exportButton}>
            <LinearGradient
              colors={['#0D7C66', '#41B8A6']}
              style={styles.exportGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.exportIcon}>📄</Text>
              <Text style={styles.exportText}>PDF hisobotni yuklab olish</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.exportButton, styles.exportSecondary]}>
            <Text style={styles.exportIcon}>📊</Text>
            <Text style={[styles.exportText, { color: '#0D7C66' }]}>
              Excel jadvalini yuklab olish
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

// Summary Card Component
const SummaryCard = ({ icon, value, unit, label, trend, trendUp, color }) => {
  return (
    <View style={styles.summaryCard}>
      <LinearGradient
        colors={[color + '15', color + '05']}
        style={styles.summaryGradient}
      >
        <Text style={styles.summaryIcon}>{icon}</Text>
        <View style={styles.summaryContent}>
          <View style={styles.summaryValueRow}>
            <Text style={[styles.summaryValue, { color }]}>{value}</Text>
            <Text style={styles.summaryUnit}>{unit}</Text>
          </View>
          <Text style={styles.summaryLabel}>{label}</Text>
          <View style={styles.trendBadge}>
            <Text style={[styles.trendText, trendUp ? styles.trendUp : styles.trendDown]}>
              {trend}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

// Chart Bar Component
const ChartBar = ({ label, height, color }) => {
  return (
    <View style={styles.barWrapper}>
      <View style={styles.barContainer}>
        <View style={[styles.bar, { height: `${height}%`, backgroundColor: color }]} />
      </View>
      <Text style={styles.barLabel}>{label}</Text>
    </View>
  );
};

// Metric Row Component
const MetricRow = ({ icon, label, value, subtext, color, progress }) => {
  return (
    <View style={styles.metricRow}>
      <View style={styles.metricLeft}>
        <Text style={styles.metricIcon}>{icon}</Text>
        <View style={styles.metricTexts}>
          <Text style={styles.metricLabel}>{label}</Text>
          <Text style={styles.metricSubtext}>{subtext}</Text>
        </View>
      </View>
      <Text style={[styles.metricValue, { color }]}>{value}</Text>
      <View style={styles.progressContainer}>
        <View style={styles.progressBg}>
          <View style={[styles.progressBar, { width: `${progress * 100}%`, backgroundColor: color }]} />
        </View>
      </View>
    </View>
  );
};

// Field Comparison Component
const FieldComparison = ({ name, area, saved, efficiency, rank }) => {
  const getRankEmoji = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '📍';
  };

  return (
    <View style={styles.comparisonCard}>
      <View style={styles.comparisonHeader}>
        <Text style={styles.rankEmoji}>{getRankEmoji(rank)}</Text>
        <View style={styles.comparisonInfo}>
          <Text style={styles.comparisonName}>{name}</Text>
          <Text style={styles.comparisonArea}>{area}</Text>
        </View>
      </View>
      <View style={styles.comparisonStats}>
        <View style={styles.comparisonStat}>
          <Text style={styles.comparisonStatLabel}>Tejaldi</Text>
          <Text style={styles.comparisonStatValue}>{saved}</Text>
        </View>
        <View style={styles.comparisonDivider} />
        <View style={styles.comparisonStat}>
          <Text style={styles.comparisonStatLabel}>Samaradorlik</Text>
          <Text style={[styles.comparisonStatValue, { color: '#0D7C66' }]}>
            {efficiency}
          </Text>
        </View>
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
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  content: {
    flex: 1,
  },
  periodSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 8,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  periodButtonActive: {
    backgroundColor: '#E8F6F4',
    borderColor: '#0D7C66',
  },
  periodText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5A7373',
  },
  periodTextActive: {
    color: '#0D7C66',
  },
  summaryGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  summaryGradient: {
    padding: 16,
  },
  summaryIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  summaryContent: {
    gap: 4,
  },
  summaryValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  summaryUnit: {
    fontSize: 11,
    color: '#5A7373',
    fontWeight: '600',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#5A7373',
    fontWeight: '500',
  },
  trendBadge: {
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  trendText: {
    fontSize: 12,
    fontWeight: '700',
  },
  trendUp: {
    color: '#27AE60',
  },
  trendDown: {
    color: '#E74C3C',
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A3A3A',
  },
  chartLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0D7C66',
  },
  chartArea: {
    height: 180,
    marginBottom: 12,
  },
  barsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  barContainer: {
    flex: 1,
    width: '70%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  barLabel: {
    fontSize: 11,
    color: '#5A7373',
    fontWeight: '600',
  },
  chartLegend: {
    fontSize: 12,
    color: '#8FA8A3',
    textAlign: 'center',
  },
  metricsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A3A3A',
    marginBottom: 16,
  },
  metricRow: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  metricLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  metricTexts: {
    flex: 1,
  },
  metricLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A3A3A',
    marginBottom: 2,
  },
  metricSubtext: {
    fontSize: 12,
    color: '#5A7373',
  },
  metricValue: {
    position: 'absolute',
    right: 16,
    top: 16,
    fontSize: 18,
    fontWeight: '800',
  },
  progressContainer: {
    marginTop: 4,
  },
  progressBg: {
    height: 6,
    backgroundColor: '#E8F6F4',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  comparisonSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  comparisonCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  comparisonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  rankEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  comparisonInfo: {
    flex: 1,
  },
  comparisonName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A3A3A',
    marginBottom: 2,
  },
  comparisonArea: {
    fontSize: 12,
    color: '#5A7373',
  },
  comparisonStats: {
    flexDirection: 'row',
    backgroundColor: '#F7FFFE',
    borderRadius: 8,
    padding: 12,
  },
  comparisonStat: {
    flex: 1,
    alignItems: 'center',
  },
  comparisonStatLabel: {
    fontSize: 11,
    color: '#5A7373',
    marginBottom: 4,
  },
  comparisonStatValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A3A3A',
  },
  comparisonDivider: {
    width: 1,
    backgroundColor: '#E8F6F4',
    marginHorizontal: 12,
  },
  exportSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  exportButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
  },
  exportGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  exportSecondary: {
    backgroundColor: '#E8F6F4',
  },
  exportIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  exportText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
