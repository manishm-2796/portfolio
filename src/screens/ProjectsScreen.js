import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientBackground, SectionHeader, ProjectCard } from '../components';
import { COLORS, SIZES } from '../constants/theme';
import { PROJECTS } from '../data/portfolio';

const ProjectsScreen = () => {
    const insets = useSafeAreaInsets();
    const [filter, setFilter] = useState('all');

    const filteredProjects =
        filter === 'all'
            ? PROJECTS
            : PROJECTS.filter((p) => p.featured);

    return (
        <GradientBackground>
            <ScrollView
                style={styles.container}
                contentContainerStyle={[
                    styles.contentContainer,
                    { paddingTop: insets.top + 20 },
                ]}
                showsVerticalScrollIndicator={false}
            >
                <SectionHeader
                    title="My Projects"
                    subtitle="Showcase of my recent work and side projects"
                />

                {/* Filter Tabs */}
                <View style={styles.filterContainer}>
                    <TouchableOpacity
                        style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
                        onPress={() => setFilter('all')}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                filter === 'all' && styles.filterTextActive,
                            ]}
                        >
                            All Projects
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.filterTab,
                            filter === 'featured' && styles.filterTabActive,
                        ]}
                        onPress={() => setFilter('featured')}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                filter === 'featured' && styles.filterTextActive,
                            ]}
                        >
                            Featured
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Projects Count */}
                <Text style={styles.projectCount}>
                    Showing {filteredProjects.length} project(s)
                </Text>

                {/* Projects List */}
                <View style={styles.projectsContainer}>
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        padding: SIZES.padding,
    },
    filterContainer: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    filterTab: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: COLORS.backgroundCard,
        marginRight: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    filterTabActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    filterText: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    filterTextActive: {
        color: COLORS.textPrimary,
    },
    projectCount: {
        fontSize: SIZES.small,
        color: COLORS.textMuted,
        marginBottom: 16,
    },
    projectsContainer: {
        marginTop: 8,
    },
});

export default ProjectsScreen;
