import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const Card = ({ children, style, onPress, gradient = false, gradientColors }) => {
    const CardWrapper = onPress ? TouchableOpacity : View;

    if (gradient) {
        return (
            <CardWrapper
                style={[styles.container, style]}
                onPress={onPress}
                activeOpacity={0.8}
            >
                <LinearGradient
                    colors={gradientColors || [COLORS.primary, COLORS.accent]}
                    style={styles.gradientCard}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    {children}
                </LinearGradient>
            </CardWrapper>
        );
    }

    return (
        <CardWrapper
            style={[styles.container, styles.card, style]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            {children}
        </CardWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: SIZES.radiusLarge,
        overflow: 'hidden',
        ...SHADOWS.medium,
    },
    card: {
        backgroundColor: COLORS.backgroundCard,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    gradientCard: {
        padding: SIZES.padding,
        borderRadius: SIZES.radiusLarge,
    },
});

export default Card;
