const Course = ({ course }) => {
    const totalExercises = course.parts.reduce((sum, part) => sum + part.exercises, 0)
    
    const Part = ({ part }) => (
        <p>
            {part.name} {part.exercises}
        </p>
    )

    return (
        <div>
            <h1>{course.name}</h1>
            {course.parts.map(part => (
                <Part key={part.id} part={part} />
            ))}
            <p>
                <strong>
                    Total of {totalExercises} exercises
                </strong>
            </p>
        </div>
    )
}

export default Course