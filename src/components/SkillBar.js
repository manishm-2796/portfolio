import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES } from '../constants/theme';

const SkillBar = ({ name, level, delay = 0 }) => {
    const animatedWidth = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(animatedWidth, {
            toValue: level,
            duration: 1000,
            delay: delay,
            useNativeDriver: false,
        }).start();
    }, [level, delay]);

    const width = animatedWidth.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
    });

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.level}>{level}%</Text>
            </View>
            <View style={styles.barContainer}>
                <Animated.View style={[styles.bar, { width }]}>
                    <LinearGradient
                        colors={[COLORS.primary, COLORS.accent]}
                        style={styles.gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    />
                </Animated.View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: SIZES.margin,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    name: {
        color: COLORS.textPrimary,
        fontSize: SIZES.font,
        fontWeight: '500',
    },
    level: {
        color: COLORS.textSecondary,
        fontSize: SIZES.small,
    },
    barContainer: {
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 4,
        overflow: 'hidden',
    },
    bar: {
        height: '100%',
        borderRadius: 4,
        overflow: 'hidden',
    },
    gradient: {
        flex: 1,
    },
});

export default SkillBar;
