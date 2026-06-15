import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES } from '../constants/theme';

const SectionHeader = ({ title, subtitle }) => {
    return (
        <View style={styles.container}>
            <View style={styles.titleContainer}>
                <Text style={styles.title}>{title}</Text>
                <LinearGradient
                    colors={[COLORS.primary, COLORS.accent]}
                    style={styles.underline}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                />
            </View>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: SIZES.margin * 1.5,
    },
    titleContainer: {
        alignSelf: 'flex-start',
    },
    title: {
        fontSize: SIZES.xlarge,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    underline: {
        height: 3,
        borderRadius: 2,
        width: '60%',
    },
    subtitle: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        marginTop: 8,
    },
});

export default SectionHeader;
