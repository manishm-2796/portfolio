import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES } from '../constants/theme';

const TimelineItem = ({ item, type = 'experience', isLast = false }) => {
    const isExperience = type === 'experience';

    return (
        <View style={styles.container}>
            {/* Timeline Line */}
            <View style={styles.timeline}>
                <LinearGradient
                    colors={[COLORS.primary, COLORS.accent]}
                    style={styles.dot}
                />
                {!isLast && <View style={styles.line} />}
            </View>

            {/* Content */}
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>
                        {isExperience ? item.role : item.degree}
                    </Text>
                    {item.current && (
                        <View style={styles.currentBadge}>
                            <Text style={styles.currentText}>Current</Text>
                        </View>
                    )}
                </View>

                <Text style={styles.company}>
                    {isExperience ? item.company : item.school}
                </Text>

                <View style={styles.meta}>
                    <Text style={styles.location}>{item.location}</Text>
                    <Text style={styles.date}>
                        {item.startDate} - {item.endDate}
                    </Text>
                </View>

                {item.gpa && (
                    <Text style={styles.gpa}>GPA: {item.gpa}</Text>
                )}

                <View style={styles.descriptionContainer}>
                    {(isExperience ? item.description : item.highlights)?.map((point, index) => (
                        <View key={index} style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.descriptionText}>{point}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginBottom: SIZES.margin,
    },
    timeline: {
        alignItems: 'center',
        marginRight: SIZES.margin,
    },
    dot: {
        width: 14,
        height: 14,
        borderRadius: 7,
    },
    line: {
        width: 2,
        flex: 1,
        backgroundColor: 'rgba(99, 102, 241, 0.3)',
        marginTop: 4,
    },
    content: {
        flex: 1,
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 4,
    },
    title: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        flex: 1,
    },
    currentBadge: {
        backgroundColor: COLORS.success + '30',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 10,
    },
    currentText: {
        color: COLORS.success,
        fontSize: SIZES.small,
        fontWeight: '600',
    },
    company: {
        fontSize: SIZES.font,
        fontWeight: '600',
        color: COLORS.primary,
        marginBottom: 4,
    },
    meta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    location: {
        fontSize: SIZES.small,
        color: COLORS.textSecondary,
    },
    date: {
        fontSize: SIZES.small,
        color: COLORS.textMuted,
    },
    gpa: {
        fontSize: SIZES.small,
        color: COLORS.accent,
        fontWeight: '600',
        marginBottom: 8,
    },
    descriptionContainer: {
        marginTop: 4,
    },
    bulletPoint: {
        flexDirection: 'row',
        marginBottom: 6,
    },
    bullet: {
        color: COLORS.primary,
        marginRight: 8,
        fontSize: SIZES.font,
    },
    descriptionText: {
        flex: 1,
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
});

export default TimelineItem;
