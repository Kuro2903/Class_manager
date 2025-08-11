<script setup lang="ts">
import { ref, reactive } from "vue";
import { NCollapse, NCollapseItem, NButton } from "naive-ui";

interface Course {
  id: number;
  name: string;
  lesson: {
    id: number;
    name: string;
    session: {
      id: number;
      name: string;
    }[];
  }[];
}

const courses = ref<Course[]>([
  {
    id: 1,
    name: "Nội dung bài giảng",
    lesson: [
      {
        id: 1,
        name: "Chương 1",
        session: [
          { id: 1, name: "Bài học 1.1" },
          { id: 2, name: "Bài học 1.2" },
        ],
      },
      {
        id: 2,
        name: "Chương 2",
        session: [
          { id: 3, name: "Bài học 2.1" },
          { id: 4, name: "Bài học 2.2" },
        ],
      },
    ],
  },
]);

const addLesson = (courseId: number) => {
  const course = courses.value.find((c) => c.id === courseId);
  if (course) {
    course.lesson.push({
      id: Date.now(),
      name: `Chương ${course.lesson.length + 1}`,
      session: [],
    });
  }
};

const addSession = (courseId: number, lessonId: number) => {
  const course = courses.value.find((c) => c.id === courseId);
  if (course) {
    const lesson = course.lesson.find((l) => l.id === lessonId);
    if (lesson) {
      lesson.session.push({
        id: Date.now(),
        name: `Bài học ${lesson.session.length + 1}`,
      });
    }
  }
};
</script>

<template>
  <div class="w-64 rounded-lg bg-gray-100 p-4">
    <NCollapse>
      <NCollapseItem
        v-for="course in courses"
        :key="course.id"
        :title="course.name"
      >
        <NButton @click="addLesson(course.id)" class="mb-2" size="small"
          >Thêm Chương</NButton
        >
        <NCollapse>
          <NCollapseItem
            v-for="lesson in course.lesson"
            :key="lesson.id"
            :title="lesson.name"
          >
            <NButton
              @click="addSession(course.id, lesson.id)"
              class="mb-2"
              size="small"
              >Thêm Bài học</NButton
            >
            <NCollapse>
              <NCollapseItem
                v-for="session in lesson.session"
                :key="session.id"
                :title="session.name"
              />
            </NCollapse>
          </NCollapseItem>
        </NCollapse>
      </NCollapseItem>
    </NCollapse>
  </div>
</template>
