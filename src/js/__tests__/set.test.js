import { Bowman } from '../heroes'
import { Swordsman } from '../heroes'
import { Team } from '../set'

test ('добавления одиночное и группа', () => {
    let team = new Team()
    team.add(new Bowman('Vasia'))
    expect(team.toArray()).toEqual([{
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: "Vasia",
        type: "Bowman",
    }])

    team.add(new Bowman('Piter'))
    expect(team.toArray()).toEqual([{
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: "Vasia",
        type: "Bowman",
    },
    {
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: "Piter",
        type: "Bowman",
    }])

    team.addAll(new Bowman('Miron'), new Swordsman('Macron'))
    expect(team.toArray()).toEqual([{
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: "Vasia",
        type: "Bowman",
    },
    {
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: "Piter",
        type: "Bowman",
    },
    {
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: "Miron",
        type: "Bowman",
    },
    {
        attack: 40,
        defence: 10,
        health: 100,
        level: 1,
        name: "Macron",
        type: "Swordsman",
    }])

    team.add(new Bowman('Dima'))
    expect(team.inspect(new Bowman('Dima'))).toBe(false);

    team.add(new Bowman('John'))
    expect(team.inspect(new Bowman('Mike'))).toBe(true);


})

test ('найти прерывание по ошибке', () => {
    let team = new Team()
    team.add(new Bowman('Vasia'))
    expect(function() {
        team.add(new Bowman('Vasia'))
    }).toThrow(new Error('Этот персонаж уже есть в команде'));
})

