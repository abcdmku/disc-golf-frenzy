import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Fog, PerspectiveCamera, Scene } from 'three'
import { practiceHole } from '../src/courses.js'
import { windAt } from '../src/physics.js'
import { createWeather } from '../src/weather.js'

test('the funnel follows the simulated vortex and Wind Change redirects local rain', () => {
  const scene = new Scene()
  const camera = new PerspectiveCamera()
  const hole = practiceHole(4, 120, 'tornado', 'frenzy')
  const weather = createWeather(scene, hole)
  const funnel = scene.getObjectByName('Tornado')
  const rain = scene.getObjectByName('Airborne particles')
  for (const time of [0, 2, 4, 7]) {
    const flight = { time, pos: hole.tee, active: { wind: time === 2 ? 1 : 0 }, vel: { x: 0, z: 12 } }
    const { tornado } = windAt(hole, flight.pos, time)
    weather.update(camera, 1 / 60, flight)
    assert.deepEqual(funnel.position.toArray(), [tornado.x, tornado.y, -tornado.z])
    if (time === 2) assert.deepEqual(rain.material.uniforms.wind.value.toArray(), [0, -8])
  }
  weather.dispose()
  assert.equal(scene.children.length, 0)
})

test('storm fog recovers, particle controls work in place and disposal restores scenery', () => {
  for (const type of ['hurricane', 'blizzard']) {
    const scene = new Scene()
    const camera = new PerspectiveCamera()
    scene.fog = new Fog(0xffffff, 12, 220)
    const settings = { particles: 1 }
    const hole = practiceHole(3, 120, type, 'frenzy')
    const weather = createWeather(scene, hole, settings)
    const particles = scene.getObjectByName('Airborne particles')
    const density = particles.geometry.instanceCount
    const advance = (time) => {
      for (let i = 0; i < 60; i++) weather.update(camera, 1 / 60, { pos: hole.tee, time })
    }
    advance(3)
    const activeFar = scene.fog.far
    assert.ok(activeFar < 220)
    advance(7)
    assert.ok(scene.fog.far > activeFar)
    settings.reduced = true
    advance(7)
    assert.ok(particles.geometry.instanceCount < density)
    settings.particles = 0
    advance(7)
    assert.equal(particles.visible, false)
    weather.dispose()
    assert.equal(scene.fog.far, 220)
    assert.equal(scene.children.length, 0)
  }
})
