// Loads a 3D scene after the text is on screen; the page still works if it fails.
import { Component, Suspense } from 'react'
export default class Scene extends Component {
  state = { bad: false }
  static getDerivedStateFromError() { return { bad: true } }
  render() { return this.state.bad ? null : <Suspense fallback={null}>{this.props.children}</Suspense> }
}
